require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');
const fs = require('fs');

// ── Startup env validation ──
const REQUIRED_ENV = [
  'CARDCOM_TERMINAL', 'CARDCOM_API_NAME', 'CARDCOM_API_PASSWORD',
  'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY',
  'CARDCOM_NOTIFY_SECRET',
];
const missingEnv = REQUIRED_ENV.filter((k) => !process.env[k]);
if (missingEnv.length) {
  console.error('STARTUP ERROR — missing env vars:', missingEnv.join(', '));
  if (require.main === module) process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${PORT}`);

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// ── Security headers ──
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        'https://unpkg.com',
        // Babel standalone transpiles inline scripts — both unsafe-inline and unsafe-eval are required
        "'unsafe-inline'",
        "'unsafe-eval'",
      ],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https://unpkg.com'],
      connectSrc: ["'self'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
    },
  },
}));

// ── Request logging ──
if (process.env.VERCEL) {
  app.use(morgan('combined'));
} else {
  const accessLogStream = fs.createWriteStream(
    path.join(__dirname, 'access.log'), { flags: 'a' }
  );
  app.use(morgan('combined', { stream: accessLogStream }));
}

// ── Body parser (10kb limit) ──
app.use(express.json({ limit: '10kb' }));

// ── Static files — serve only what's needed ──
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/style.css', express.static(path.join(__dirname, 'style.css')));
app.use('/_ds_bundle.js', express.static(path.join(__dirname, '_ds_bundle.js')));

// ── Rate limiter (note: in-memory — per-instance on Vercel serverless) ──
const checkoutLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'יותר מדי ניסיונות. נסה שוב בעוד דקה.' },
});

// ── Save lead + create Cardcom checkout ──
app.post('/save-lead', checkoutLimiter, async (req, res) => {
  const { name, phone, email } = req.body || {};

  if (!name || String(name).trim().length < 2) {
    return res.status(400).json({ error: 'נא להזין שם מלא' });
  }
  if (!phone || String(phone).trim().replace(/\D/g, '').length < 9) {
    return res.status(400).json({ error: 'נא להזין מספר טלפון תקין' });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'נא להזין כתובת אימייל תקינה' });
  }

  let leadId = null;
  const cleanName  = String(name).trim().slice(0, 100);
  const cleanPhone = String(phone).trim().slice(0, 20);
  const cleanEmail = String(email || '').trim().slice(0, 200);

  let { data: lead, error: dbError } = await supabase.from('leads').insert({
    name: cleanName, phone: cleanPhone, email: cleanEmail, paid: false,
  }).select('id').single();

  if (dbError && dbError.code === 'PGRST204') {
    console.warn('email column missing — run: ALTER TABLE leads ADD COLUMN IF NOT EXISTS email text NOT NULL DEFAULT \'\';');
    ({ data: lead, error: dbError } = await supabase.from('leads').insert({
      name: cleanName, phone: cleanPhone, paid: false,
    }).select('id').single());
  }

  if (dbError) {
    console.error('Supabase insert error:', dbError.message);
  } else {
    leadId = lead.id;
  }

  try {
    const response = await fetch('https://secure.cardcom.solutions/api/v11/LowProfile/Create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        TerminalNumber: parseInt(process.env.CARDCOM_TERMINAL),
        ApiName: process.env.CARDCOM_API_NAME,
        ApiPassword: process.env.CARDCOM_API_PASSWORD,
        Amount: 790,
        CoinID: 1,
        ProductName: 'קורס מתקין מנעולים חכמים מוסמך',
        SuccessRedirectUrl: `${BASE_URL}/success.html`,
        FailedRedirectUrl: `${BASE_URL}/cancel.html`,
        ReturnValue: leadId ? String(leadId) : '',
        MinNumOfPayments: 5,
        MaxNumOfPayments: 5,
        Language: 'he',
      }),
    });

    const data = await response.json();

    if (data.ResponseCode !== 0) {
      console.error('Cardcom error:', data.Description);
      return res.status(500).json({ error: 'שגיאה בעיבוד הבקשה. נסה שוב.' });
    }

    // Validate URL is from Cardcom before redirecting client
    if (!data.Url || !String(data.Url).startsWith('https://secure.cardcom.solutions/')) {
      console.error('Cardcom returned unexpected URL:', data.Url);
      return res.status(500).json({ error: 'שגיאה בעיבוד הבקשה. נסה שוב.' });
    }

    res.json({ url: data.Url });
  } catch (err) {
    console.error('Cardcom error:', err.message);
    res.status(500).json({ error: 'שגיאה בעיבוד הבקשה. נסה שוב.' });
  }
});

// ── Cardcom payment notification — marks existing lead as paid ──
app.post('/cardcom-notify', express.urlencoded({ extended: true }), async (req, res) => {
  try {
    // timingSafeEqual requires identical buffer lengths — reject early if lengths differ
    const providedSecret = String(req.headers['x-cardcom-secret'] || req.body.NotifySecret || '');
    const expectedSecret = process.env.CARDCOM_NOTIFY_SECRET;
    const provided = Buffer.from(providedSecret);
    const expected = Buffer.from(expectedSecret);
    if (provided.length !== expected.length || !crypto.timingSafeEqual(provided, expected)) {
      console.warn('cardcom-notify: invalid secret, rejecting request from', req.ip);
      return res.status(403).send('Forbidden');
    }

    const { Operation, ReturnValue } = req.body;

    if (Operation !== '1') return res.send('OK');

    const leadId = parseInt(ReturnValue, 10);
    if (!ReturnValue || isNaN(leadId) || leadId <= 0) {
      console.warn('cardcom-notify: invalid ReturnValue', ReturnValue);
      return res.send('OK');
    }

    // Verify the lead exists and is not already paid before updating
    const { data: existing, error: fetchError } = await supabase
      .from('leads')
      .select('id, paid')
      .eq('id', leadId)
      .single();

    if (fetchError || !existing) {
      console.warn('cardcom-notify: lead not found for id', leadId);
      return res.send('OK');
    }

    if (existing.paid) {
      return res.send('OK');
    }

    const { error } = await supabase.from('leads')
      .update({ paid: true })
      .eq('id', leadId);

    if (error) console.error('Supabase update error:', error.message);

    res.send('OK');
  } catch (err) {
    console.error('cardcom-notify error:', err.message);
    res.status(500).send('Error');
  }
});

// ── HTML pages ──
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/success.html', (req, res) => res.sendFile(path.join(__dirname, 'success.html')));
app.get('/cancel.html', (req, res) => res.sendFile(path.join(__dirname, 'cancel.html')));

// ── 404 handler ──
app.use((req, res) => {
  res.status(404).json({ error: 'לא נמצא' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
