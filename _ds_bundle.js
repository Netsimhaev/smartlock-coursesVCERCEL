/* @ds-bundle: {"format":3,"namespace":"TECHPRODesignSystem_4d4225","components":[{"name":"Accordion","sourcePath":"components/content/Accordion.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"FeatureCard","sourcePath":"components/content/FeatureCard.jsx"},{"name":"Stat","sourcePath":"components/content/Stat.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"}],"sourceHashes":{"components/content/Accordion.jsx":"dec40b13cb81","components/content/Card.jsx":"705b306cd37b","components/content/FeatureCard.jsx":"22dde64f537b","components/content/Stat.jsx":"d417628ad10a","components/core/Badge.jsx":"7ca2394c1242","components/core/Button.jsx":"8eff9c6e122d","components/core/Input.jsx":"2d9a44252af2","ui_kits/landing/common.jsx":"907a3fb1b5dd","ui_kits/landing/parts1.jsx":"ac1d3abcc811","ui_kits/landing/parts2.jsx":"95419114b969"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TECHPRODesignSystem_4d4225 = window.TECHPRODesignSystem_4d4225 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Accordion.jsx
try { (() => {
/**
 * TECH.PRO Accordion ג€” disclosure list for FAQ / curriculum modules.
 * Single-open by default. Cyan active state, smooth height reveal.
 */
function Accordion({
  items = [],
  allowMultiple = false,
  defaultOpen = [],
  style = {}
}) {
  const [open, setOpen] = React.useState(new Set(defaultOpen));
  const toggle = i => {
    setOpen(prev => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(i)) {
        next.delete(i);
      } else {
        next.add(i);
      }
      return next;
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, items.map((it, i) => {
    const isOpen = open.has(i);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        borderRadius: 'var(--radius-lg)',
        border: `1px solid ${isOpen ? 'var(--accent-ring)' : 'var(--border-default)'}`,
        background: isOpen ? 'linear-gradient(160deg, rgba(22,182,234,0.08), rgba(22,182,234,0))' : 'var(--surface-card)',
        overflow: 'hidden',
        transition: 'border-color var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => toggle(i),
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '18px 22px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'inherit',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 17,
        color: isOpen ? 'var(--text-strong)' : 'var(--text-body)'
      }
    }, /*#__PURE__*/React.createElement("span", null, it.q), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 'none',
        width: 28,
        height: 28,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: isOpen ? 'var(--accent)' : 'var(--surface-inset)',
        color: isOpen ? 'var(--text-on-accent)' : 'var(--text-muted)',
        fontSize: 18,
        fontWeight: 700,
        lineHeight: 1,
        transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
        transition: 'transform var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)'
      }
    }, "+")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateRows: isOpen ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--dur-slow) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 22px 20px',
        fontSize: 15,
        lineHeight: 1.7,
        color: 'var(--text-muted)'
      }
    }, it.a))));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TECH.PRO Card ג€” elevated surface container. Optional cyan glow + hover lift.
 * The workhorse panel for features, pricing, testimonials.
 */
function Card({
  children,
  variant = 'default',
  glow = false,
  hover = false,
  padding = 24,
  style = {},
  ...rest
}) {
  const variants = {
    default: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-default)'
    },
    raised: {
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-subtle)'
    },
    outline: {
      background: 'transparent',
      border: '1px solid var(--border-default)'
    },
    accent: {
      background: 'linear-gradient(160deg, rgba(22,182,234,0.10), rgba(22,182,234,0.02))',
      border: '1px solid var(--accent-ring)'
    }
  };
  const v = variants[variant] || variants.default;
  const base = {
    borderRadius: 'var(--radius-xl)',
    padding,
    background: v.background,
    border: v.border,
    boxShadow: glow ? 'var(--glow-cyan-md)' : 'var(--shadow-md)',
    transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
    ...style
  };
  const onEnter = e => {
    if (!hover) return;
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = 'var(--glow-cyan-md)';
    e.currentTarget.style.borderColor = 'var(--accent-ring)';
  };
  const onLeave = e => {
    if (!hover) return;
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = glow ? 'var(--glow-cyan-md)' : 'var(--shadow-md)';
    e.currentTarget.style.borderColor = '';
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: base,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/FeatureCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TECH.PRO FeatureCard ג€” icon tile + title + description. Composes Card.
 * The repeating unit for "what you'll learn" / benefit grids.
 */
function FeatureCard({
  icon,
  title,
  children,
  badge,
  hover = true,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Card, _extends({
    variant: "raised",
    hover: hover,
    padding: 26,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      height: '100%',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 'var(--radius-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--accent-soft)',
      color: 'var(--accent)',
      border: '1px solid var(--accent-ring)'
    }
  }, icon), badge), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 20,
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.65,
      color: 'var(--text-muted)'
    }
  }, children)));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TECH.PRO Stat ג€” a big headline number with a label. Used for proof points
 * ("+1,200 ׳‘׳•׳’׳¨׳™׳", "97% ׳©׳‘׳™׳¢׳•׳× ׳¨׳¦׳•׳"). Cyan value, muted label.
 */
function Stat({
  value,
  label,
  suffix = '',
  prefix = '',
  align = 'start',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      textAlign: align,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(34px, 4vw, 52px)',
      lineHeight: 1,
      letterSpacing: '-0.02em',
      color: 'var(--text-strong)',
      display: 'flex',
      alignItems: 'baseline',
      gap: 2
    }
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, prefix), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--grad-cyan)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    }
  }, value), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)',
      fontSize: '0.6em'
    }
  }, suffix)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: 'var(--text-muted)'
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TECH.PRO Badge ג€” compact status / category pill. Mono-ish label,
 * cyan accent by default. Good for "׳—׳“׳©", module tags, status chips.
 */
function Badge({
  children,
  tone = 'accent',
  soft = true,
  size = 'md',
  dot = false,
  style = {},
  ...rest
}) {
  const tones = {
    accent: {
      fg: 'var(--cyan-300)',
      soft: 'var(--accent-soft)',
      solidBg: 'var(--accent)',
      solidFg: 'var(--text-on-accent)'
    },
    neutral: {
      fg: 'var(--ink-200)',
      soft: 'rgba(255,255,255,0.08)',
      solidBg: 'var(--ink-600)',
      solidFg: 'var(--white)'
    },
    success: {
      fg: '#7ff0bb',
      soft: 'rgba(40,209,124,0.16)',
      solidBg: 'var(--success-500)',
      solidFg: '#06281a'
    },
    warning: {
      fg: '#ffd98a',
      soft: 'rgba(255,176,32,0.16)',
      solidBg: 'var(--warning-500)',
      solidFg: '#3a2600'
    },
    danger: {
      fg: '#ff9aa7',
      soft: 'rgba(255,84,104,0.16)',
      solidBg: 'var(--danger-500)',
      solidFg: '#fff'
    }
  };
  const t = tones[tone] || tones.accent;
  const sizes = {
    sm: {
      fontSize: 11,
      padding: '3px 9px',
      gap: 5
    },
    md: {
      fontSize: 12,
      padding: '5px 12px',
      gap: 6
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: s.gap,
    padding: s.padding,
    fontFamily: 'var(--font-mono)',
    fontSize: s.fontSize,
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-pill)',
    background: soft ? t.soft : t.solidBg,
    color: soft ? t.fg : t.solidFg,
    border: soft ? '1px solid transparent' : 'none',
    lineHeight: 1.1,
    whiteSpace: 'nowrap',
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: soft ? t.fg : t.solidFg,
      flex: 'none'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TECH.PRO Button ג€” bold, confident CTA. Primary uses the signature cyan
 * gradient + glow; secondary is an outlined ghost on dark surfaces.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  full = false,
  disabled = false,
  iconStart = null,
  iconEnd = null,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '0 16px',
      height: 38,
      fontSize: 14,
      radius: 'var(--radius-sm)',
      gap: 8
    },
    md: {
      padding: '0 24px',
      height: 48,
      fontSize: 16,
      radius: 'var(--radius-md)',
      gap: 10
    },
    lg: {
      padding: '0 34px',
      height: 58,
      fontSize: 18,
      radius: 'var(--radius-md)',
      gap: 12
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--grad-cyan)',
      color: 'var(--text-on-accent)',
      border: '1px solid transparent',
      boxShadow: 'var(--glow-cyan-sm)',
      fontWeight: 800
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-strong)',
      boxShadow: 'none',
      fontWeight: 700
    },
    ghost: {
      background: 'transparent',
      color: 'var(--accent)',
      border: '1px solid transparent',
      boxShadow: 'none',
      fontWeight: 700
    },
    solid: {
      background: 'var(--surface-card)',
      color: 'var(--text-strong)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-sm)',
      fontWeight: 700
    }
  };
  const v = variants[variant] || variants.primary;
  const base = {
    display: full ? 'flex' : 'inline-flex',
    width: full ? '100%' : 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: s.height,
    padding: s.padding,
    fontFamily: 'var(--font-display)',
    fontSize: s.fontSize,
    fontWeight: v.fontWeight,
    lineHeight: 1,
    borderRadius: s.radius,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)',
    whiteSpace: 'nowrap',
    background: v.background,
    color: v.color,
    border: v.border,
    boxShadow: v.boxShadow,
    ...style
  };
  const onEnter = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(-1px)';
    if (variant === 'primary') e.currentTarget.style.boxShadow = 'var(--glow-cyan-md)';
    if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--accent)';
    if (variant === 'ghost') e.currentTarget.style.background = 'var(--accent-soft)';
    if (variant === 'solid') e.currentTarget.style.borderColor = 'var(--border-strong)';
  };
  const onLeave = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = v.boxShadow;
    e.currentTarget.style.borderColor = '';
    if (variant === 'ghost') e.currentTarget.style.background = 'transparent';
    e.currentTarget.style.border = v.border;
  };
  const onDown = e => {
    if (!disabled) e.currentTarget.style.transform = 'translateY(1px) scale(0.99)';
  };
  const onUp = e => {
    if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)';
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave,
    onMouseDown: onDown,
    onMouseUp: onUp,
    style: base
  }, rest), iconStart, children, iconEnd);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TECH.PRO Input ג€” RTL text field on dark surfaces. Optional label,
 * leading icon, and helper/error text. Cyan focus ring.
 */
function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  helper,
  error,
  icon = null,
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || `tp-input-${Math.random().toString(36).slice(2, 8)}`;
  const borderColor = error ? 'var(--danger-500)' : focus ? 'var(--accent)' : 'var(--border-default)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7,
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-body)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 50,
      padding: '0 16px',
      background: 'var(--surface-inset)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: focus && !error ? '0 0 0 3px var(--accent-ring)' : 'none',
      transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
      opacity: disabled ? 0.5 : 1
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: focus ? 'var(--accent)' : 'var(--text-faint)',
      display: 'flex'
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text-strong)',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      height: '100%'
    }
  }, rest))), (helper || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: error ? 'var(--danger-500)' : 'var(--text-faint)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/common.jsx
try { (() => {
/* TECH.PRO landing ג€” shared helpers (Icon, Section, Arc, eyebrow) */

// Lucide icon recolored via CSS mask so it takes currentColor.
function Icon({
  name,
  size = 24,
  color = 'currentColor',
  style = {}
}) {
  const url = `https://unpkg.com/lucide-static@0.460.0/icons/${name}.svg`;
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: size,
      height: size,
      display: 'inline-block',
      flex: 'none',
      background: color,
      WebkitMask: `url(${url}) center / contain no-repeat`,
      mask: `url(${url}) center / contain no-repeat`,
      ...style
    }
  });
}
function Eyebrow({
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: 'var(--accent)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 1,
      background: 'var(--accent)',
      opacity: 0.7
    }
  }), children);
}

// The signature cyan arc line.
function Arc({
  width = 900,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: 'translate(-50%, -55%)',
      width,
      height: width * 0.32,
      borderRadius: '50%',
      background: 'var(--grad-arc)',
      WebkitMask: 'radial-gradient(closest-side, transparent 97%, #000 98%)',
      mask: 'radial-gradient(closest-side, transparent 97%, #000 98%)',
      opacity: 0.85,
      pointerEvents: 'none',
      ...style
    }
  });
}

// Section wrapper with consistent max-width + padding.
function Section({
  children,
  id,
  style = {},
  inner = {},
  bleed = false
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      position: 'relative',
      padding: '96px 24px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: bleed ? 'none' : 1200,
      margin: '0 auto',
      position: 'relative',
      ...inner
    }
  }, children));
}

// Section heading block (eyebrow + title + optional sub), centered.
function SectionHead({
  eyebrow,
  title,
  sub,
  center = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: center ? 'center' : 'start',
      maxWidth: center ? 720 : 'none',
      margin: center ? '0 auto 56px' : '0 0 40px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: center ? 'center' : 'flex-start'
    }
  }, eyebrow && /*#__PURE__*/React.createElement(Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(30px, 4vw, 44px)',
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
      color: 'var(--text-strong)'
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 18,
      lineHeight: 1.7,
      color: 'var(--text-muted)'
    }
  }, sub));
}
Object.assign(window, {
  Icon,
  Eyebrow,
  Arc,
  Section,
  SectionHead
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/common.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/parts1.jsx
try { (() => {
/* TECH.PRO landing ג€” Nav, Hero, Proof, Value */

const {
  Button,
  Badge,
  Stat,
  FeatureCard,
  Card
} = window.TECHPRODesignSystem_4d4225;
function Nav({
  onEnroll
}) {
  const [open, setOpen] = React.useState(false);
  const links = [{
    label: '׳”׳×׳•׳›׳ ׳™׳×',
    href: '#curriculum'
  }, {
    label: '׳׳׳” ׳׳ ׳—׳ ׳•',
    href: '#value'
  }, {
    label: '׳׳—׳™׳¨',
    href: '#pricing'
  }, {
    label: '׳©׳׳׳•׳×',
    href: '#faq'
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(12,15,20,0.72)',
      backdropFilter: 'var(--blur-glass)',
      WebkitBackdropFilter: 'var(--blur-glass)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      height: 72,
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/techpro-logo-light.png",
    alt: "TECH.PRO",
    style: {
      height: 26
    }
  }), /*#__PURE__*/React.createElement("nav", {
    className: "tp-nav-links",
    style: {
      alignItems: 'center',
      gap: 30
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.href,
    href: l.href,
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--text-body)',
      textDecoration: 'none'
    }
  }, l.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: onEnroll
  }, "\u05D4\u05E6\u05D8\u05E8\u05E4\u05D5 \u05DC\u05E7\u05D5\u05E8\u05E1"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "tp-nav-toggle",
    "aria-label": "\u05E4\u05EA\u05D7 \u05EA\u05E4\u05E8\u05D9\u05D8",
    "aria-expanded": open,
    onClick: () => setOpen(o => !o),
    style: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-sm)',
      background: 'transparent',
      border: '1px solid var(--border-strong)',
      cursor: 'pointer',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: open ? 'x' : 'menu',
    size: 20,
    color: 'var(--text-strong)'
  })))), /*#__PURE__*/React.createElement("nav", {
    className: `tp-nav-mobile-panel${open ? ' is-open' : ''}`,
    style: {
      flexDirection: 'column',
      gap: 4,
      padding: '8px 24px 20px',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.href,
    href: l.href,
    onClick: () => setOpen(false),
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--text-body)',
      textDecoration: 'none',
      padding: '12px 0'
    }
  }, l.label))));
}
function Hero({
  onEnroll
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--grad-glow)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "tp-grid-texture",
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.5,
      pointerEvents: 'none',
      WebkitMaskImage: 'linear-gradient(to bottom, #000, transparent 80%)',
      maskImage: 'linear-gradient(to bottom, #000, transparent 80%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "tp-hero-grid",
    style: {
      position: 'relative',
      maxWidth: 1200,
      margin: '0 auto',
      padding: '88px 24px 96px',
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 26
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "// TECH.PRO ACADEMY"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(40px, 5.4vw, 68px)',
      lineHeight: 1.02,
      letterSpacing: '-0.025em',
      color: 'var(--text-strong)'
    }
  }, "\u05DE\u05E0\u05E2\u05D5\u05DC\u05D9\u05DD \u05D7\u05DB\u05DE\u05D9\u05DD", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--grad-cyan)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    }
  }, "\u05D1\u05E8\u05DE\u05D4 \u05D0\u05D7\u05E8\u05EA"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.65,
      color: 'var(--text-muted)',
      maxWidth: 520
    }
  }, "\u05D4\u05D4\u05DB\u05E9\u05E8\u05D4 \u05D4\u05DE\u05E7\u05D9\u05E4\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC \u05DC\u05DE\u05E0\u05E2\u05D5\u05DC\u05D9\u05DD \u05D7\u05DB\u05DE\u05D9\u05DD. \u05DE\u05D4\u05E9\u05D9\u05D5\u05D5\u05E7, \u05D3\u05E8\u05DA \u05D4\u05D4\u05EA\u05E7\u05E0\u05D4 \u05D5\u05D4\u05EA\u05DB\u05E0\u05D5\u05EA \u05D5\u05E2\u05D3 \u05E9\u05D9\u05E8\u05D5\u05EA \u05D4\u05DC\u05E7\u05D5\u05D7\u05D5\u05EA \u2014 \u05DB\u05DC \u05DE\u05D4 \u05E9\u05E6\u05E8\u05D9\u05DA \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E4\u05D5\u05DA \u05DC\u05DE\u05EA\u05E7\u05D9\u05DF \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9 \u05D5\u05DC\u05E4\u05EA\u05D5\u05D7 \u05E2\u05E1\u05E7 \u05E8\u05D5\u05D5\u05D7\u05D9."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onEnroll,
    iconStart: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 20
    })
  }, "\u05D4\u05D9\u05E8\u05E9\u05DE\u05D5 \u05E2\u05DB\u05E9\u05D9\u05D5"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    iconStart: /*#__PURE__*/React.createElement(Icon, {
      name: "play",
      size: 18
    })
  }, "\u05E6\u05E4\u05D5 \u05D1\u05D8\u05E8\u05D9\u05D9\u05DC\u05E8")), /*#__PURE__*/React.createElement("div", {
    className: "tp-hero-stats",
    style: {
      display: 'flex',
      gap: 44,
      marginTop: 18,
      paddingTop: 26,
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "1,200",
    prefix: "+",
    label: "\u05D1\u05D5\u05D2\u05E8\u05D9\u05DD \u05DE\u05D5\u05E1\u05DE\u05DB\u05D9\u05DD"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "97",
    suffix: "%",
    label: "\u05E9\u05D1\u05D9\u05E2\u05D5\u05EA \u05E8\u05E6\u05D5\u05DF"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "40",
    suffix: "+",
    label: "\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D5\u05D9\u05D3\u05D0\u05D5"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-2xl)',
      overflow: 'hidden',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--glow-cyan-lg)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/imagery/showroom.png",
    alt: "\u05E9\u05D5\u05D0\u05D5\u05E8\u05D5\u05DD TECH.PRO",
    style: {
      width: '100%',
      display: 'block',
      aspectRatio: '4 / 4.2',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(9,11,15,0.6), transparent 55%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      insetInlineStart: 18,
      top: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "success",
    dot: true,
    soft: false
  }, "\u05D4\u05E8\u05E9\u05DE\u05D4 \u05E4\u05EA\u05D5\u05D7\u05D4"))), /*#__PURE__*/React.createElement("div", {
    className: "tp-hero-badge-card",
    style: {
      position: 'absolute',
      insetInlineEnd: -18,
      bottom: -22,
      width: 230,
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-lg)',
      padding: 16,
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      alignItems: 'center',
      gap: 13
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 'var(--radius-md)',
      background: 'var(--accent-soft)',
      border: '1px solid var(--accent-ring)',
      color: 'var(--accent)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "badge-check",
    size: 24
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 16,
      color: 'var(--text-strong)'
    }
  }, "\u05EA\u05E2\u05D5\u05D3\u05EA \u05D4\u05E1\u05DE\u05DB\u05D4"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-faint)'
    }
  }, "\u05D1\u05E1\u05D9\u05D5\u05DD \u05D4\u05E7\u05D5\u05E8\u05E1"))))));
}
function Proof() {
  const items = ['׳”׳×׳§׳ ׳” ׳׳›׳ ׳¡׳•׳’׳™ ׳”׳“׳׳×׳•׳×', '׳—׳™׳‘׳•׳¨ ׳׳׳₪׳׳™׳§׳¦׳™׳”', '׳˜׳‘׳™׳¢׳× ׳׳¦׳‘׳¢ ׳•׳§׳•׳“׳™׳', '׳׳™׳•׳•׳™ ׳¢׳“ ׳₪׳×׳™׳—׳× ׳¢׳¡׳§'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--border-subtle)',
      background: 'var(--ink-950)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '22px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 38,
      flexWrap: 'wrap'
    }
  }, items.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-check",
    size: 18,
    color: "var(--accent)"
  }), t))));
}
function Value() {
  const feats = [{
    icon: 'lock-keyhole',
    title: '׳”׳×׳§׳ ׳” ׳׳§׳¦׳•׳¢׳™׳×',
    body: '׳›׳ ׳¡׳•׳’׳™ ׳”׳׳ ׳¢׳•׳׳™׳ ׳”׳—׳›׳׳™׳ ג€” ׳׳”׳“׳׳× ׳”׳¨׳׳©׳•׳ ׳” ׳•׳¢׳“ ׳”׳׳¡׳™׳¨׳” ׳׳׳§׳•׳—, ׳¦׳¢׳“ ׳׳—׳¨ ׳¦׳¢׳“.'
  }, {
    icon: 'cpu',
    title: '׳×׳›׳ ׳•׳× ׳•׳‘׳§׳¨׳”',
    body: '׳—׳™׳‘׳•׳¨ ׳׳׳₪׳׳™׳§׳¦׳™׳”, ׳§׳•׳“׳™׳, ׳˜׳‘׳™׳¢׳× ׳׳¦׳‘׳¢, ׳”׳¨׳©׳׳•׳× ׳׳¨׳—׳•׳§ ׳•׳ ׳™׳”׳•׳ ׳׳©׳×׳׳©׳™׳.'
  }, {
    icon: 'shield-check',
    title: '׳׳‘׳˜׳—׳” ׳•׳×׳§׳׳•׳×',
    body: '׳׳‘׳—׳•׳, ׳₪׳×׳¨׳•׳ ׳×׳§׳׳•׳× ׳ ׳₪׳•׳¦׳•׳× ׳•׳©׳׳™׳¨׳” ׳¢׳ ׳¨׳׳× ׳׳‘׳˜׳—׳” ׳’׳‘׳•׳”׳” ׳׳׳•׳¨׳ ׳–׳׳.'
  }, {
    icon: 'briefcase',
    title: '׳”׳§׳׳× ׳¢׳¡׳§',
    body: '׳×׳׳—׳•׳¨, ׳©׳™׳•׳•׳§ ׳•׳’׳™׳•׳¡ ׳׳§׳•׳—׳•׳× ג€” ׳׳™׳ ׳”׳•׳₪׳›׳™׳ ׳׳™׳•׳׳ ׳•׳× ׳׳׳§׳¦׳•׳¢ ׳¨׳•׳•׳—׳™.'
  }, {
    icon: 'smartphone',
    title: '׳׳¢׳¨׳›׳•׳× ׳—׳›׳׳•׳×',
    body: '׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳¢׳ ׳‘׳™׳× ׳—׳›׳, ׳׳™׳ ׳˜׳¨׳§׳•׳ ׳•׳™׳“׳׳• ׳•׳‘׳§׳¨׳× ׳›׳ ׳™׳¡׳” ׳׳×׳§׳“׳׳×.'
  }, {
    icon: 'headset',
    title: '׳©׳™׳¨׳•׳× ׳׳§׳•׳—׳•׳×',
    body: '׳׳™׳ ׳ ׳•׳×׳ ׳™׳ ׳©׳™׳¨׳•׳× ׳©׳׳™׳™׳¦׳¨ ׳”׳׳׳¦׳•׳×, ׳׳•׳ ׳™׳˜׳™׳ ׳•׳”׳›׳ ׳¡׳” ׳—׳•׳–׳¨׳×.'
  }];
  return /*#__PURE__*/React.createElement(Section, {
    id: "value",
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05DE\u05D4 \u05DC\u05D5\u05DE\u05D3\u05D9\u05DD",
    title: "\u05DE\u05D4\u05D9\u05E1\u05D5\u05D3 \u05D5\u05E2\u05D3 \u05D4\u05DC\u05E7\u05D5\u05D7 \u2014 \u05D1\u05DC\u05D9 \u05DC\u05D3\u05DC\u05D2 \u05E2\u05DC \u05E9\u05DC\u05D1",
    sub: "\u05DE\u05E1\u05DC\u05D5\u05DC \u05D0\u05D7\u05D3 \u05E9\u05DC\u05D5\u05E7\u05D7 \u05D0\u05D5\u05EA\u05DA \u05DE\u05D0\u05E4\u05E1 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05E8\u05DE\u05EA \u05DE\u05EA\u05E7\u05D9\u05DF \u05DE\u05E7\u05E6\u05D5\u05E2\u05D9 \u05D5\u05D1\u05E2\u05DC \u05E2\u05E1\u05E7."
  }), /*#__PURE__*/React.createElement("div", {
    className: "tp-value-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20
    }
  }, feats.map(f => /*#__PURE__*/React.createElement(FeatureCard, {
    key: f.title,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: f.icon,
      size: 26
    }),
    title: f.title
  }, f.body))));
}
Object.assign(window, {
  Nav,
  Hero,
  Proof,
  Value
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/parts1.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/parts2.jsx
try { (() => {
/* TECH.PRO landing ג€” Curriculum, Pricing, FAQ, Enroll, Footer */

const {
  Button,
  Badge,
  Card,
  Input,
  Accordion
} = window.TECHPRODesignSystem_4d4225;
function Curriculum() {
  const modules = [{
    n: '01',
    t: '׳׳‘׳•׳ ׳׳¢׳•׳׳ ׳”׳׳ ׳¢׳•׳׳™׳ ׳”׳—׳›׳׳™׳',
    l: 5,
    icon: 'door-open'
  }, {
    n: '02',
    t: '׳›׳׳™׳, ׳¨׳›׳™׳‘׳™׳ ׳•׳¡׳•׳’׳™ ׳“׳׳×׳•׳×',
    l: 6,
    icon: 'wrench'
  }, {
    n: '03',
    t: '׳”׳×׳§׳ ׳” ׳₪׳™׳–׳™׳× ג€” ׳©׳׳‘ ׳׳—׳¨ ׳©׳׳‘',
    l: 8,
    icon: 'lock-keyhole'
  }, {
    n: '04',
    t: '׳×׳›׳ ׳•׳×, ׳׳₪׳׳™׳§׳¦׳™׳” ׳•׳”׳¨׳©׳׳•׳×',
    l: 7,
    icon: 'cpu'
  }, {
    n: '05',
    t: '׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳׳‘׳™׳× ׳—׳›׳',
    l: 4,
    icon: 'house-wifi'
  }, {
    n: '06',
    t: '׳׳‘׳—׳•׳ ׳•׳₪׳×׳¨׳•׳ ׳×׳§׳׳•׳×',
    l: 5,
    icon: 'shield-check'
  }, {
    n: '07',
    t: '׳©׳™׳•׳•׳§, ׳×׳׳—׳•׳¨ ׳•׳’׳™׳•׳¡ ׳׳§׳•׳—׳•׳×',
    l: 6,
    icon: 'megaphone'
  }, {
    n: '08',
    t: '׳©׳™׳¨׳•׳×, ׳׳—׳¨׳™׳•׳× ׳•׳”׳›׳ ׳¡׳” ׳—׳•׳–׳¨׳×',
    l: 3,
    icon: 'headset'
  }];
  return /*#__PURE__*/React.createElement(Section, {
    id: "curriculum",
    style: {
      background: 'var(--ink-950)',
      borderBlock: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05DE\u05DC\u05D0\u05D4",
    title: "8 \u05DE\u05D5\u05D3\u05D5\u05DC\u05D9\u05DD. 44 \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D5\u05D9\u05D3\u05D0\u05D5.",
    sub: "\u05DE\u05D1\u05E0\u05D4 \u05DE\u05E1\u05D5\u05D3\u05E8 \u05E9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05DC\u05DE\u05D5\u05D3 \u05D1\u05E7\u05E6\u05D1 \u05E9\u05DC\u05DA, \u05E2\u05DD \u05D2\u05D9\u05E9\u05D4 \u05DE\u05DC\u05D0\u05D4 \u05DC\u05DB\u05DC \u05D4\u05D7\u05D9\u05D9\u05DD."
  }), /*#__PURE__*/React.createElement("div", {
    className: "tp-curriculum-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 16
    }
  }, modules.map(m => /*#__PURE__*/React.createElement(Card, {
    key: m.n,
    variant: "default",
    hover: true,
    padding: 22,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontWeight: 700,
      fontSize: 26,
      color: 'var(--accent)',
      minWidth: 44
    }
  }, m.n), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 18,
      color: 'var(--text-strong)',
      marginBottom: 4
    }
  }, m.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-faint)',
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    size: 13,
    color: "var(--text-faint)"
  }), " ", m.l, " \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05DD")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-inset)',
      color: 'var(--accent)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: m.icon,
    size: 22
  }))))));
}
function Pricing({
  onEnroll
}) {
  const includes = ['44 ׳©׳™׳¢׳•׳¨׳™ ׳•׳™׳“׳׳• ׳‘׳׳™׳›׳•׳× HD', '׳’׳™׳©׳” ׳׳׳׳” ׳׳›׳ ׳”׳—׳™׳™׳ + ׳¢׳“׳›׳•׳ ׳™׳', '׳§׳‘׳•׳¦׳× ׳‘׳•׳’׳¨׳™׳ ׳•׳׳™׳•׳•׳™ ׳׳§׳¦׳•׳¢׳™', '׳×׳‘׳ ׳™׳•׳× ׳×׳׳—׳•׳¨ ׳•׳”׳¦׳¢׳•׳× ׳׳—׳™׳¨', '׳×׳¢׳•׳“׳× ׳”׳¡׳׳›׳” ׳‘׳¡׳™׳•׳'];
  return /*#__PURE__*/React.createElement(Section, {
    id: "pricing"
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05D4\u05E6\u05D8\u05E8\u05E4\u05D5\u05EA",
    title: "\u05D4\u05E9\u05E7\u05E2\u05D4 \u05D0\u05D7\u05EA, \u05DE\u05E7\u05E6\u05D5\u05E2 \u05DC\u05DB\u05DC \u05D4\u05D7\u05D9\u05D9\u05DD"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560,
      margin: '0 auto',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-1px',
      borderRadius: 'var(--radius-2xl)',
      background: 'var(--grad-cyan)',
      opacity: 0.5,
      filter: 'blur(22px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement(Card, {
    variant: "raised",
    glow: true,
    padding: 36,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 22,
      color: 'var(--text-strong)'
    }
  }, "\u05D4\u05E7\u05D5\u05E8\u05E1 \u05D4\u05DE\u05DC\u05D0"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: 'var(--text-faint)'
    }
  }, "\u05DE\u05E0\u05E2\u05D5\u05DC\u05D9\u05DD \u05D7\u05DB\u05DE\u05D9\u05DD \u2014 \u05DE\u05D4\u05D9\u05E1\u05D5\u05D3 \u05E2\u05D3 \u05D4\u05E2\u05E1\u05E7")), /*#__PURE__*/React.createElement(Badge, {
    tone: "warning",
    dot: true
  }, "\u05E0\u05D5\u05EA\u05E8\u05D5 \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 56,
      color: 'var(--text-strong)',
      letterSpacing: '-0.02em'
    }
  }, "\u20AA1,490"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      color: 'var(--text-faint)',
      textDecoration: 'line-through'
    }
  }, "\u20AA2,200")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--accent)',
      marginBottom: 26
    }
  }, "\u05D0\u05D5 3 \u05EA\u05E9\u05DC\u05D5\u05DE\u05D9\u05DD \u05DC\u05DC\u05D0 \u05E8\u05D9\u05D1\u05D9\u05EA"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      marginBottom: 28
    }
  }, includes.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      fontSize: 16,
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-check",
    size: 20,
    color: "var(--accent)"
  }), " ", t))), /*#__PURE__*/React.createElement(Button, {
    full: true,
    size: "lg",
    onClick: onEnroll
  }, "\u05D0\u05E0\u05D9 \u05E8\u05D5\u05E6\u05D4 \u05DC\u05D4\u05E6\u05D8\u05E8\u05E3"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 14,
      fontSize: 13,
      color: 'var(--text-faint)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield-check",
    size: 15,
    color: "var(--text-faint)"
  }), " 14 \u05D9\u05DE\u05D9 \u05D4\u05D7\u05D6\u05E8 \u05DB\u05E1\u05E4\u05D9 \u05DE\u05DC\u05D0"))));
}
function Faq() {
  const items = [{
    q: '׳¦׳¨׳™׳ ׳ ׳™׳¡׳™׳•׳ ׳§׳•׳“׳ ׳‘׳×׳—׳•׳?',
    a: '׳‘׳›׳׳ ׳׳. ׳”׳§׳•׳¨׳¡ ׳׳×׳—׳™׳ ׳׳׳₪׳¡ ׳•׳׳׳•׳•׳” ׳׳•׳×׳ ׳¦׳¢׳“ ׳׳—׳¨ ׳¦׳¢׳“ ׳¢׳“ ׳¨׳׳× ׳׳×׳§׳™׳ ׳׳§׳¦׳•׳¢׳™ ׳•׳‘׳¢׳ ׳¢׳¡׳§.'
  }, {
    q: '׳›׳׳” ׳–׳׳ ׳׳•׳§׳— ׳׳¡׳™׳™׳?',
    a: '׳׳×׳” ׳׳•׳׳“ ׳‘׳§׳¦׳‘ ׳©׳׳ ג€” ׳”׳’׳™׳©׳” ׳׳׳׳” ׳׳›׳ ׳”׳—׳™׳™׳, ׳׳– ׳׳₪׳©׳¨ ׳׳¡׳™׳™׳ ׳‘׳©׳‘׳•׳¢ ׳׳• ׳׳₪׳¨׳•׳¡ ׳¢׳ ׳—׳•׳“׳©׳™׳.'
  }, {
    q: '׳”׳׳ ׳׳§׳‘׳׳™׳ ׳×׳¢׳•׳“׳”?',
    a: '׳›׳. ׳‘׳¡׳™׳•׳ ׳”׳§׳•׳¨׳¡ ׳•׳”׳”׳¢׳¨׳›׳” ׳׳§׳‘׳׳™׳ ׳×׳¢׳•׳“׳× ׳”׳¡׳׳›׳” ׳¨׳©׳׳™׳× ׳©׳ TECH.PRO Academy.'
  }, {
    q: '׳׳™׳׳• ׳›׳׳™׳ ׳¦׳¨׳™׳?',
    a: '׳‘׳¨׳©׳™׳׳× ׳”׳¦׳™׳•׳“ ׳©׳‘׳׳•׳“׳•׳ 2 ׳ ׳₪׳¨׳˜ ׳‘׳“׳™׳•׳§ ׳׳” ׳¦׳¨׳™׳ ג€” ׳¨׳•׳‘ ׳”׳›׳׳™׳ ׳–׳׳™׳ ׳™׳ ׳•׳‘׳¡׳™׳¡׳™׳™׳, ׳•׳ ׳©׳׳— ׳¡׳₪׳§׳™׳ ׳׳•׳׳׳¦׳™׳.'
  }, {
    q: '׳™׳© ׳”׳—׳–׳¨ ׳›׳¡׳₪׳™?',
    a: '׳‘׳”׳—׳׳˜. 14 ׳™׳•׳ ׳”׳—׳–׳¨ ׳›׳¡׳₪׳™ ׳׳׳, ׳׳׳ ׳©׳׳׳•׳×. ׳׳ ׳—׳ ׳• ׳‘׳˜׳•׳—׳™׳ ׳‘׳¢׳¨׳ ׳©׳×׳§׳‘׳.'
  }];
  return /*#__PURE__*/React.createElement(Section, {
    id: "faq"
  }, /*#__PURE__*/React.createElement(SectionHead, {
    eyebrow: "\u05E9\u05D0\u05DC\u05D5\u05EA \u05E0\u05E4\u05D5\u05E6\u05D5\u05EA",
    title: "\u05DB\u05DC \u05DE\u05D4 \u05E9\u05E8\u05E6\u05D9\u05EA \u05DC\u05D3\u05E2\u05EA"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Accordion, {
    defaultOpen: [0],
    items: items
  })));
}
function Enroll({
  name,
  phone,
  onName,
  onPhone,
  onSubmit,
  submitted
}) {
  return /*#__PURE__*/React.createElement(Section, {
    id: "enroll",
    style: {
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--grad-glow)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "tp-enroll-card",
    style: {
      position: 'relative',
      maxWidth: 880,
      margin: '0 auto',
      background: 'var(--surface-raised)',
      border: '1px solid var(--accent-ring)',
      borderRadius: 'var(--radius-2xl)',
      padding: '48px 44px',
      boxShadow: 'var(--glow-cyan-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "tp-enroll-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 40,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "// \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '16px 0 12px',
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 34,
      lineHeight: 1.1,
      color: 'var(--text-strong)'
    }
  }, "\u05DE\u05E9\u05D0\u05D9\u05E8\u05D9\u05DD \u05E4\u05E8\u05D8\u05D9\u05DD", /*#__PURE__*/React.createElement("br", null), "\u05D5\u05DE\u05EA\u05E7\u05D3\u05DE\u05D9\u05DD \u05DC\u05E7\u05E8\u05D9\u05D9\u05E8\u05D4", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.6,
      color: 'var(--text-muted)'
    }
  }, "\u05E0\u05D7\u05D6\u05D5\u05E8 \u05D0\u05DC\u05D9\u05DA \u05E2\u05DD \u05DB\u05DC \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD, \u05DE\u05D7\u05D9\u05E8 \u05DE\u05D9\u05D5\u05D7\u05D3 \u05D5\u05DE\u05D5\u05E2\u05D3\u05D9 \u05E4\u05EA\u05D9\u05D7\u05D4.")), /*#__PURE__*/React.createElement("div", null, submitted ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 12,
      padding: '28px 0',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "circle-check",
    size: 48,
    color: "var(--success-500)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 22,
      color: 'var(--text-strong)'
    }
  }, "\u05EA\u05D5\u05D3\u05D4! \u05E7\u05D9\u05D1\u05DC\u05E0\u05D5 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D8\u05D9\u05DD"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: 'var(--text-muted)'
    }
  }, "\u05E0\u05E6\u05D9\u05D2 \u05D9\u05D7\u05D6\u05D5\u05E8 \u05D0\u05DC\u05D9\u05DA \u05D1\u05D4\u05E7\u05D3\u05DD.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "\u05E9\u05DD \u05DE\u05DC\u05D0",
    placeholder: "\u05D9\u05E9\u05E8\u05D0\u05DC \u05D9\u05E9\u05E8\u05D0\u05DC\u05D9",
    value: name,
    onChange: onName,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "user",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(Input, {
    label: "\u05D8\u05DC\u05E4\u05D5\u05DF",
    type: "tel",
    placeholder: "050-0000000",
    value: phone,
    onChange: onPhone,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 18
    })
  }), /*#__PURE__*/React.createElement(Button, {
    full: true,
    size: "lg",
    onClick: onSubmit,
    disabled: !name || !phone
  }, "\u05E9\u05DC\u05D7\u05D5 \u05DC\u05D9 \u05E4\u05E8\u05D8\u05D9\u05DD"))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--ink-950)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '40px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/techpro-logo-light.png",
    alt: "TECH.PRO",
    style: {
      height: 24
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 18,
      alignItems: 'center',
      color: 'var(--text-faint)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--text-muted)',
      fontSize: 14
    }
  }, "\u05E6\u05D5\u05E8 \u05E7\u05E9\u05E8"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--text-muted)',
      fontSize: 14
    }
  }, "\u05EA\u05E7\u05E0\u05D5\u05DF"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--text-muted)',
      fontSize: 14
    }
  }, "\u05E4\u05E8\u05D8\u05D9\u05D5\u05EA")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-faint)'
    }
  }, "\xA9 2026 TECH.PRO Academy")));
}
Object.assign(window, {
  Curriculum,
  Pricing,
  Faq,
  Enroll,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/parts2.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

})();
