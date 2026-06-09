/* @ds-bundle: {"format":3,"namespace":"LMImportadosDesignSystem_c97657","components":[{"name":"Accordion","sourcePath":"components/core/Accordion.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"PriceTag","sourcePath":"components/core/PriceTag.jsx"},{"name":"ProductCard","sourcePath":"components/core/ProductCard.jsx"},{"name":"QtyStepper","sourcePath":"components/core/QtyStepper.jsx"},{"name":"Rating","sourcePath":"components/core/Rating.jsx"},{"name":"SectionHeader","sourcePath":"components/core/SectionHeader.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"TrustBadge","sourcePath":"components/core/TrustBadge.jsx"}],"sourceHashes":{"components/core/Accordion.jsx":"4805d471e6f7","components/core/Badge.jsx":"d64841b54229","components/core/Button.jsx":"c4109ec4d48f","components/core/IconButton.jsx":"194ebb75c870","components/core/Input.jsx":"967ed10d6949","components/core/PriceTag.jsx":"9c4743465553","components/core/ProductCard.jsx":"c6ba0e52326a","components/core/QtyStepper.jsx":"20afc879727b","components/core/Rating.jsx":"bab522b94e83","components/core/SectionHeader.jsx":"5f046ac1c2f5","components/core/Tag.jsx":"fc579707d1bd","components/core/TrustBadge.jsx":"177273d88b7e","ui_kits/storefront/App.jsx":"23aed29f697a","ui_kits/storefront/Cart.jsx":"77330217da76","ui_kits/storefront/Catalog.jsx":"95b1a2bbe45b","ui_kits/storefront/Home.jsx":"46c7848638f0","ui_kits/storefront/Product.jsx":"8bc23a182376","ui_kits/storefront/chrome.jsx":"6ed722d41c8a","ui_kits/storefront/data.js":"ac3b70bd0147","ui_kits/storefront/ui.jsx":"d608d7f537b9"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LMImportadosDesignSystem_c97657 = window.LMImportadosDesignSystem_c97657 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Accordion.jsx
try { (() => {
/**
 * Accordion — FAQ / objection-handling disclosure list.
 * `items` is [{ q, a }]. First item can default open via `defaultOpen`.
 */
function Accordion({
  items = [],
  defaultOpen = -1,
  style = {}
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, items.map((item, i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setOpen(isOpen ? -1 : i),
      onMouseEnter: e => e.currentTarget.style.color = 'var(--gold-200)',
      onMouseLeave: e => e.currentTarget.style.color = isOpen ? 'var(--gold-300)' : 'var(--text-1)',
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '20px 4px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-display)',
        fontSize: '1.3rem',
        fontWeight: 600,
        color: isOpen ? 'var(--gold-300)' : 'var(--text-1)',
        textAlign: 'left',
        transition: 'color var(--dur-fast) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("span", null, item.q), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 'none',
        fontSize: '1.4rem',
        color: 'var(--gold-400)',
        transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
        transition: 'transform var(--dur-base) var(--ease-out)',
        lineHeight: 1
      }
    }, "+")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateRows: isOpen ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--dur-base) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9375rem',
        lineHeight: 1.65,
        color: 'var(--text-2)',
        margin: 0,
        padding: '0 4px 22px'
      }
    }, item.a))));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small status/marketing pill.
 * `selo` is the signature gold "100% Original" authenticity badge.
 */
function Badge({
  children,
  variant = 'selo',
  style = {},
  ...rest
}) {
  const base = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    fontSize: '0.6875rem',
    letterSpacing: '0.04em',
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4em',
    padding: '7px 12px',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid transparent',
    whiteSpace: 'nowrap'
  };
  const variants = {
    selo: {
      background: 'var(--gold-400)',
      color: 'var(--text-on-gold)'
    },
    sale: {
      background: 'var(--sale)',
      color: '#fff'
    },
    new: {
      background: 'var(--surface-raised)',
      color: 'var(--gold-300)',
      borderColor: 'var(--border-gold)'
    },
    soft: {
      background: 'var(--accent-soft)',
      color: 'var(--gold-300)',
      borderColor: 'var(--border-gold)'
    },
    bestseller: {
      background: 'linear-gradient(180deg, var(--gold-300), var(--gold-500))',
      color: 'var(--text-on-gold)'
    },
    stock: {
      background: 'color-mix(in srgb, var(--success) 16%, transparent)',
      color: 'var(--success)',
      borderColor: 'color-mix(in srgb, var(--success) 40%, transparent)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — LM Importados primary action primitive.
 * Gold-forward, pill-shaped, with brand hover-lift + glow.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  disabled = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '9px 18px',
      fontSize: '0.8125rem'
    },
    md: {
      padding: '13px 26px',
      fontSize: '0.9375rem'
    },
    lg: {
      padding: '17px 36px',
      fontSize: '1.0625rem'
    }
  };
  const base = {
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    letterSpacing: 'var(--ls-button)',
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.55em',
    border: '1.5px solid transparent',
    borderRadius: 'var(--radius-pill)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out), color var(--dur-base) var(--ease-out)',
    WebkitTapHighlightColor: 'transparent',
    ...sizes[size]
  };
  const variants = {
    primary: {
      background: 'linear-gradient(180deg, var(--gold-300), var(--gold-500))',
      color: 'var(--text-on-gold)',
      borderColor: 'var(--gold-400)',
      boxShadow: 'var(--shadow-gold)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--gold-300)',
      borderColor: 'var(--border-gold-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-2)',
      borderColor: 'transparent'
    },
    dark: {
      background: 'var(--surface-raised)',
      color: 'var(--text-1)',
      borderColor: 'var(--border-subtle)'
    },
    whatsapp: {
      background: 'linear-gradient(135deg, var(--whatsapp), var(--whatsapp-700))',
      color: '#fff',
      borderColor: 'transparent',
      boxShadow: '0 12px 26px color-mix(in srgb, var(--whatsapp) 26%, transparent)'
    },
    pix: {
      background: 'linear-gradient(135deg, var(--pix), var(--pix-700))',
      color: '#04302a',
      borderColor: 'transparent'
    }
  };
  const hoverIn = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'var(--lift)';
    if (variant === 'primary') e.currentTarget.style.boxShadow = 'var(--glow-gold), var(--shadow-md)';
    if (variant === 'secondary') {
      e.currentTarget.style.background = 'var(--accent-soft)';
      e.currentTarget.style.color = 'var(--gold-200)';
    }
    if (variant === 'ghost') e.currentTarget.style.color = 'var(--gold-300)';
  };
  const hoverOut = e => {
    if (disabled) return;
    e.currentTarget.style.transform = 'none';
    e.currentTarget.style.boxShadow = variants[variant].boxShadow || 'none';
    if (variant === 'secondary') {
      e.currentTarget.style.background = 'transparent';
      e.currentTarget.style.color = 'var(--gold-300)';
    }
    if (variant === 'ghost') e.currentTarget.style.color = 'var(--text-2)';
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: hoverIn,
    onMouseLeave: hoverOut,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — circular ghost/gold button for header utilities
 * (search, cart, wishlist, back-to-top) and carousel arrows.
 */
function IconButton({
  children,
  variant = 'ghost',
  size = 44,
  label,
  badge = null,
  onClick,
  style = {},
  ...rest
}) {
  const variants = {
    ghost: {
      background: 'transparent',
      color: 'var(--text-1)',
      border: '1px solid transparent'
    },
    outline: {
      background: 'transparent',
      color: 'var(--gold-300)',
      border: '1px solid var(--border-gold)'
    },
    gold: {
      background: 'var(--gold-400)',
      color: 'var(--text-on-gold)',
      border: '1px solid var(--gold-400)'
    },
    surface: {
      background: 'var(--surface-raised)',
      color: 'var(--text-1)',
      border: '1px solid var(--border-subtle)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    onClick: onClick,
    onMouseEnter: e => {
      e.currentTarget.style.color = variant === 'gold' ? 'var(--text-on-gold)' : 'var(--gold-300)';
      if (variant === 'ghost') e.currentTarget.style.background = 'var(--surface-hover)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = variants[variant].color;
      if (variant === 'ghost') e.currentTarget.style.background = 'transparent';
    },
    style: {
      position: 'relative',
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-pill)',
      cursor: 'pointer',
      transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
      ...variants[variant],
      ...style
    }
  }, rest), children, badge != null && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -2,
      right: -2,
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--gold-400)',
      color: 'var(--text-on-gold)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.625rem',
      fontWeight: 700,
      borderRadius: 'var(--radius-pill)',
      border: '2px solid var(--surface-page)'
    }
  }, badge));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — dark field with gold focus ring. Supports leading icon + search style.
 */
function Input({
  label,
  hint,
  iconLeft = null,
  type = 'text',
  pill = false,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '7px',
      fontFamily: 'var(--font-sans)',
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      fontWeight: 500,
      color: 'var(--text-2)',
      letterSpacing: '0.01em'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: pill ? '0 18px' : '0 14px',
      height: 50,
      background: 'var(--surface-card)',
      border: `1.5px solid ${focused ? 'var(--gold-400)' : 'var(--border-subtle)'}`,
      borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-sm)',
      boxShadow: focused ? 'var(--ring-gold)' : 'none',
      transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)'
    }
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      color: focused ? 'var(--gold-300)' : 'var(--text-3)',
      display: 'flex'
    }
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      color: 'var(--text-1)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9375rem',
      ...style
    }
  }, rest))), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      color: 'var(--text-3)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/PriceTag.jsx
try { (() => {
/**
 * PriceTag — BRL price lockup with promo anchoring + Pix line.
 * Mirrors the brand pricing logic: regular (struck) → promo (now) → Pix → installments.
 */
function PriceTag({
  price,
  compareAt = null,
  pixPrice = null,
  installments = null,
  size = 'md',
  style = {}
}) {
  const fmt = n => n.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const sizes = {
    sm: {
      now: '1.25rem',
      sub: '0.75rem'
    },
    md: {
      now: '1.75rem',
      sub: '0.8125rem'
    },
    lg: {
      now: 'clamp(2rem, 3vw, 2.75rem)',
      sub: '0.9375rem'
    }
  };
  const s = sizes[size];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '10px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.now,
      fontWeight: 600,
      color: 'var(--text-1)',
      letterSpacing: '-0.01em'
    }
  }, "R$ ", fmt(price)), compareAt != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.sub,
      color: 'var(--text-4)',
      textDecoration: 'line-through'
    }
  }, "R$ ", fmt(compareAt)), compareAt != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.sub,
      color: 'var(--sale)',
      fontWeight: 700
    }
  }, "\u2212", Math.round((1 - price / compareAt) * 100), "%")), pixPrice != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.sub,
      color: 'var(--pix)',
      fontWeight: 600
    }
  }, "R$ ", fmt(pixPrice), " no Pix"), installments != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.sub,
      color: 'var(--text-3)'
    }
  }, "ou ", installments, "x de R$ ", fmt(price / installments), " sem juros"));
}
Object.assign(__ds_scope, { PriceTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PriceTag.jsx", error: String((e && e.message) || e) }); }

// components/core/QtyStepper.jsx
try { (() => {
/**
 * QtyStepper — quantity control for cart lines & product page.
 * Controlled: pass `value` + `onChange`. Falls back to internal state if omitted.
 */
function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'md',
  style = {}
}) {
  const [internal, setInternal] = React.useState(value ?? 1);
  const v = value ?? internal;
  const set = n => {
    const clamped = Math.max(min, Math.min(max, n));
    if (onChange) onChange(clamped);else setInternal(clamped);
  };
  const dims = size === 'sm' ? {
    btn: 30,
    font: '0.875rem',
    w: 34
  } : {
    btn: 40,
    font: '1rem',
    w: 44
  };
  const btnStyle = {
    width: dims.btn,
    height: dims.btn,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    border: 'none',
    color: 'var(--gold-300)',
    fontSize: '1.25rem',
    fontFamily: 'var(--font-sans)',
    cursor: 'pointer',
    lineHeight: 1,
    userSelect: 'none',
    transition: 'color var(--dur-fast) var(--ease-out)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-card)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Diminuir",
    style: btnStyle,
    onMouseEnter: e => e.currentTarget.style.color = 'var(--gold-200)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--gold-300)',
    onClick: () => set(v - 1),
    disabled: v <= min
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: dims.w,
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: dims.font,
      color: 'var(--text-1)'
    }
  }, v), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Aumentar",
    style: btnStyle,
    onMouseEnter: e => e.currentTarget.style.color = 'var(--gold-200)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--gold-300)',
    onClick: () => set(v + 1),
    disabled: v >= max
  }, "+"));
}
Object.assign(__ds_scope, { QtyStepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/QtyStepper.jsx", error: String((e && e.message) || e) }); }

// components/core/Rating.jsx
try { (() => {
/**
 * Rating — gold star row with optional numeric score + review count.
 * Stars are inline SVG (no icon dependency) so the card renders standalone.
 */
function Rating({
  value = 5,
  count = null,
  size = 16,
  showScore = false,
  style = {}
}) {
  const Star = ({
    fill
  }) => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    style: {
      display: 'block',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: `g${fill}`
  }, /*#__PURE__*/React.createElement("stop", {
    offset: `${fill * 100}%`,
    stopColor: "var(--star)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: `${fill * 100}%`,
    stopColor: "var(--ink-500)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3 1.1-6.47L2.6 9.35l6.5-.95L12 2.5z",
    fill: fill >= 1 ? 'var(--star)' : fill <= 0 ? 'var(--ink-500)' : `url(#g${fill})`
  }));
  const stars = [0, 1, 2, 3, 4].map(i => Math.max(0, Math.min(1, value - i)));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: '2px'
    }
  }, stars.map((f, i) => /*#__PURE__*/React.createElement(Star, {
    key: i,
    fill: f
  }))), showScore && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: 'var(--text-1)'
    }
  }, value.toFixed(1)), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--text-3)'
    }
  }, "(", count, ")"));
}
Object.assign(__ds_scope, { Rating });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Rating.jsx", error: String((e && e.message) || e) }); }

// components/core/ProductCard.jsx
try { (() => {
/**
 * ProductCard — the catalog tile. Photo on a gold-aura panel, serif name,
 * brand, olfactive reference, rating, price ladder and an add CTA.
 */
function ProductCard({
  image,
  name,
  brand,
  gender,
  inspiration,
  price,
  compareAt = null,
  pixPrice = null,
  rating = null,
  reviews = null,
  badge = null,
  onAdd,
  onClick,
  style = {}
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: onClick,
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-card)',
      border: `1px solid ${hover ? 'var(--border-gold-strong)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      cursor: onClick ? 'pointer' : 'default',
      transform: hover ? 'var(--lift)' : 'none',
      boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '1 / 1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '22px',
      background: 'radial-gradient(62% 56% at 50% 40%, color-mix(in srgb, var(--gold-400) 20%, transparent), transparent 70%), var(--ink-850)'
    }
  }, badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 14,
      left: 14,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: badge.variant || 'selo'
  }, badge.label)), gender && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 14,
      right: 14,
      zIndex: 2,
      fontFamily: 'var(--font-sans)',
      fontSize: '0.625rem',
      fontWeight: 600,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-3)',
      background: 'color-mix(in srgb, var(--ink-950) 55%, transparent)',
      padding: '5px 9px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--border-subtle)'
    }
  }, gender), /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name,
    style: {
      maxHeight: '100%',
      maxWidth: '78%',
      objectFit: 'contain',
      filter: 'drop-shadow(var(--shadow-product))',
      transform: hover ? 'scale(1.04)' : 'scale(1)',
      transition: 'transform var(--dur-slow) var(--ease-out)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      padding: '18px 18px 20px'
    }
  }, brand && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.6875rem',
      fontWeight: 600,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-gold)'
    }
  }, brand), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.1,
      color: 'var(--text-1)',
      margin: 0
    }
  }, name), inspiration && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: 'var(--text-3)'
    }
  }, "Inspira\xE7\xE3o olfativa: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-2)'
    }
  }, inspiration)), rating != null && /*#__PURE__*/React.createElement(__ds_scope.Rating, {
    value: rating,
    count: reviews,
    size: 14
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '2px'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PriceTag, {
    price: price,
    compareAt: compareAt,
    pixPrice: pixPrice,
    size: "sm"
  })), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm",
    fullWidth: true,
    style: {
      marginTop: '6px'
    },
    onClick: e => {
      e.stopPropagation();
      onAdd && onAdd();
    }
  }, "Adicionar \xE0 sacola")));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeader.jsx
try { (() => {
/**
 * SectionHeader — the brand's eyebrow + serif title lockup.
 * Eyebrow is tracked-uppercase gold, flanked by an optional rule.
 */
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  rule = true,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      maxWidth: align === 'center' ? '640px' : 'none',
      marginInline: align === 'center' ? 'auto' : '0',
      ...style
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--t-eyebrow)',
      fontWeight: 500,
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-gold)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px'
    }
  }, rule && /*#__PURE__*/React.createElement("span", {
    style: {
      height: 1,
      width: 32,
      background: 'linear-gradient(90deg, var(--gold-500), transparent)'
    }
  }), eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      color: 'var(--text-1)',
      fontSize: 'var(--t-h2)',
      lineHeight: 'var(--lh-tight)',
      letterSpacing: 'var(--ls-display)',
      margin: 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '1.0625rem',
      color: 'var(--text-3)',
      lineHeight: 'var(--lh-normal)',
      margin: 0
    }
  }, subtitle));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — gold-outline chip for fragrance attributes (fixação, projeção, ocasião)
 * and olfactive notes. `check` style prefixes a gold ✓ (used in note lists).
 */
function Tag({
  children,
  tone = 'outline',
  check = false,
  style = {},
  ...rest
}) {
  const base = {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.8125rem',
    fontWeight: 400,
    lineHeight: 1,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45em',
    padding: '8px 14px',
    borderRadius: 'var(--radius-pill)',
    whiteSpace: 'nowrap'
  };
  const tones = {
    outline: {
      color: 'var(--gold-300)',
      border: '1px solid var(--border-gold)',
      background: 'var(--accent-soft)'
    },
    plain: {
      color: 'var(--text-2)',
      border: '1px solid var(--border-subtle)',
      background: 'transparent'
    },
    solid: {
      color: 'var(--text-on-gold)',
      border: '1px solid var(--gold-400)',
      background: 'var(--gold-400)',
      fontWeight: 600
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...tones[tone],
      ...style
    }
  }, rest), check && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-400)',
      fontWeight: 700
    }
  }, "\u2713"), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/TrustBadge.jsx
try { (() => {
/**
 * TrustBadge — icon + label reassurance unit (authenticity, shipping, Pix,
 * returns). Use in a row beneath the buy button or in the footer trust bar.
 */
function TrustBadge({
  icon,
  title,
  subtitle,
  layout = 'row',
  style = {}
}) {
  const isCol = layout === 'col';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: isCol ? 'column' : 'row',
      alignItems: isCol ? 'center' : 'flex-start',
      textAlign: isCol ? 'center' : 'left',
      gap: isCol ? '10px' : '12px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      width: 42,
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-soft)',
      border: '1px solid var(--border-gold)',
      color: 'var(--gold-300)'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      fontWeight: 600,
      color: 'var(--text-1)'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      color: 'var(--text-3)',
      lineHeight: 1.4
    }
  }, subtitle)));
}
Object.assign(__ds_scope, { TrustBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TrustBadge.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/App.jsx
try { (() => {
/* LM Importados storefront — App shell: routing, cart state, toast */
const {
  useState,
  useEffect,
  useRef
} = React;
function Toast({
  toast
}) {
  if (!toast) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      top: 84,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1100,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '13px 18px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-gold-strong)',
      boxShadow: 'var(--shadow-lg)',
      animation: 'lmToast .3s var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: '50%',
      background: 'var(--success)',
      color: '#06301d',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "check",
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      color: 'var(--text-1)',
      fontWeight: 500
    }
  }, toast));
}
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById('lm-scroll');
    const onScroll = () => setShow((el ? el.scrollTop : window.scrollY) > 600);
    const t = el || window;
    t.addEventListener('scroll', onScroll);
    return () => t.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const el = document.getElementById('lm-scroll');
      (el || window).scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    },
    "aria-label": "Voltar ao topo",
    style: {
      position: 'fixed',
      left: 22,
      bottom: 22,
      zIndex: 300,
      width: 48,
      height: 48,
      borderRadius: '50%',
      background: 'var(--gold-400)',
      color: 'var(--text-on-gold)',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "chevron-up",
    size: 24
  }));
}
function App() {
  const [route, setRoute] = useState('home');
  const [product, setProduct] = useState(null);
  const [filter, setFilter] = useState('Todos');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const [conf, setConf] = useState(null);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTo({
      top: 0
    });
  }, [route, product]);
  const toastT = useRef(null);
  const flash = msg => {
    setToast(msg);
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(null), 2200);
  };
  const nav = (r, f) => {
    if (f) setFilter(f);
    if (r !== 'catalog') setQuery('');
    setRoute(r);
  };
  const openProduct = p => {
    setProduct(p);
    setRoute('product');
  };
  const addToCart = (p, qty = 1) => {
    setCart(c => {
      const ex = c.find(x => x.id === p.id);
      return ex ? c.map(x => x.id === p.id ? {
        ...x,
        qty: x.qty + qty
      } : x) : [...c, {
        id: p.id,
        qty
      }];
    });
    flash(`${p.name} adicionado à sacola`);
  };
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const finishOrder = (total, pay) => {
    setConf({
      total,
      pay
    });
    setRoute('confirm');
    setCart([]);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(AnnouncementBar, null), /*#__PURE__*/React.createElement(Header, {
    cartCount: cartCount,
    onNav: nav,
    onCart: () => setRoute('cart'),
    query: query,
    setQuery: setQuery
  }), /*#__PURE__*/React.createElement("main", {
    id: "lm-scroll",
    ref: scrollRef,
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, route === 'home' && /*#__PURE__*/React.createElement(Home, {
    onOpen: openProduct,
    onAdd: p => addToCart(p, 1),
    onNav: nav
  }), route === 'catalog' && /*#__PURE__*/React.createElement(Catalog, {
    onOpen: openProduct,
    onAdd: p => addToCart(p, 1),
    filter: filter,
    setFilter: setFilter,
    query: query
  }), route === 'product' && product && /*#__PURE__*/React.createElement(Product, {
    p: product,
    onAdd: addToCart,
    onOpen: openProduct,
    onNav: nav
  }), route === 'cart' && /*#__PURE__*/React.createElement(Cart, {
    cart: cart,
    setCart: setCart,
    onNav: nav,
    onDone: finishOrder
  }), route === 'confirm' && conf && /*#__PURE__*/React.createElement(Confirmation, {
    total: conf.total,
    pay: conf.pay,
    onNav: nav
  })), /*#__PURE__*/React.createElement(Footer, {
    onNav: nav
  }))), /*#__PURE__*/React.createElement(FloatingWhatsApp, null), /*#__PURE__*/React.createElement(BackToTop, null), /*#__PURE__*/React.createElement(Toast, {
    toast: toast
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Cart.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* LM Importados storefront — Cart, Checkout (AbacatePay/Pix) & Confirmation */
const {
  useState
} = React;
const BRL = window.LM_BRL;
const FREE_SHIP = 199;
const SHIP_COST = 24.9;
function PixQR() {
  // Deterministic pseudo-QR placeholder (mock only — not a real code)
  const cells = [];
  let seed = 7;
  for (let i = 0; i < 441; i++) {
    seed = seed * 1103515245 + 12345 & 0x7fffffff;
    cells.push(seed % 100 < 48);
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 168,
      height: 168,
      background: '#fff',
      borderRadius: 10,
      padding: 10,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(21,1fr)',
      gridTemplateRows: 'repeat(21,1fr)',
      width: '100%',
      height: '100%'
    }
  }, cells.map((on, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: on ? '#0a0a0a' : 'transparent'
    }
  }))));
}
function Stepper({
  step
}) {
  const steps = ['Sacola', 'Identificação', 'Pagamento'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      justifyContent: 'center',
      marginBottom: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '9px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      fontWeight: 700,
      background: i <= step ? 'var(--gold-400)' : 'var(--surface-raised)',
      color: i <= step ? 'var(--text-on-gold)' : 'var(--text-3)',
      border: '1px solid',
      borderColor: i <= step ? 'var(--gold-400)' : 'var(--border-subtle)'
    }
  }, i < step ? '✓' : i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: i <= step ? 'var(--text-1)' : 'var(--text-3)'
    }
  }, s)), i < steps.length - 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 1,
      background: 'var(--border-subtle)'
    }
  }))));
}
function Field({
  label,
  ...rest
}) {
  const [f, setF] = useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      fontWeight: 500,
      color: 'var(--text-2)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setF(true),
    onBlur: () => setF(false)
  }, rest, {
    style: {
      height: 48,
      padding: '0 14px',
      background: 'var(--surface-card)',
      border: `1.5px solid ${f ? 'var(--gold-400)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-sm)',
      color: 'var(--text-1)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9rem',
      outline: 'none',
      boxShadow: f ? 'var(--ring-gold)' : 'none'
    }
  })));
}
function SummaryRow({
  label,
  value,
  accent,
  strong
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-sans)',
      fontSize: strong ? '1.05rem' : '0.875rem',
      fontWeight: strong ? 700 : 400,
      color: accent ? 'var(--pix)' : strong ? 'var(--text-1)' : 'var(--text-2)'
    }
  }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("span", null, value));
}
function Cart({
  cart,
  setCart,
  onNav,
  onDone
}) {
  const [step, setStep] = useState(0);
  const [pay, setPay] = useState('pix');
  const lines = cart.map(c => ({
    ...window.LM_BY_ID[c.id],
    qty: c.qty
  }));
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const totalQty = lines.reduce((s, l) => s + l.qty, 0);
  const bundle = totalQty >= 2 ? subtotal * 0.15 : 0;
  const afterBundle = subtotal - bundle;
  const shipping = afterBundle >= FREE_SHIP ? 0 : lines.length ? SHIP_COST : 0;
  const pixDisc = pay === 'pix' ? afterBundle * 0.10 : 0;
  const total = afterBundle + shipping - pixDisc;
  const freeGap = Math.max(0, FREE_SHIP - afterBundle);
  const pct = Math.min(100, afterBundle / FREE_SHIP * 100);
  const setQty = (id, q) => setCart(cart.map(c => c.id === id ? {
    ...c,
    qty: q
  } : c));
  const remove = id => setCart(cart.filter(c => c.id !== id));
  if (lines.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      className: "lm-container",
      style: {
        padding: 'var(--space-9) var(--gutter)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '18px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 70,
        height: 70,
        borderRadius: '50%',
        background: 'var(--surface-card)',
        border: '1px solid var(--border-gold)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--gold-300)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      n: "shopping-bag",
      size: 30
    })), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '2rem',
        color: 'var(--text-1)',
        margin: 0
      }
    }, "Sua sacola est\xE1 vazia"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-sans)',
        color: 'var(--text-3)',
        margin: 0
      }
    }, "Que tal garantir sua pr\xF3xima assinatura olfativa?"), /*#__PURE__*/React.createElement(Btn, {
      variant: "primary",
      size: "lg",
      iconRight: "arrow-right",
      onClick: () => onNav('catalog')
    }, "Explorar cat\xE1logo"));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      padding: 'var(--space-7) var(--gutter) var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement(Stepper, {
    step: step
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-checkout",
    style: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr',
      gap: 'var(--space-7)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      color: 'var(--text-2)',
      marginBottom: '10px'
    }
  }, freeGap > 0 ? /*#__PURE__*/React.createElement("span", null, "Faltam ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--gold-300)'
    }
  }, BRL(freeGap)), " para o ", /*#__PURE__*/React.createElement("b", null, "frete gr\xE1tis"), " \uD83D\uDE9A") : /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--success)',
      fontWeight: 600
    }
  }, "\u2713 Voc\xEA ganhou frete gr\xE1tis!")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 7,
      borderRadius: 99,
      background: 'var(--ink-700)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${pct}%`,
      height: '100%',
      background: 'linear-gradient(90deg,var(--gold-500),var(--gold-300))',
      transition: 'width var(--dur-slow) var(--ease-out)'
    }
  }))), step === 0 && lines.map(l => /*#__PURE__*/React.createElement("div", {
    key: l.id,
    style: {
      display: 'flex',
      gap: '16px',
      padding: '16px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 92,
      height: 92,
      flex: 'none',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--ink-850)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '8px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `../../assets/products/${l.img}`,
    alt: l.name,
    style: {
      maxHeight: '100%',
      maxWidth: '100%',
      objectFit: 'contain'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.7rem',
      fontWeight: 600,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--text-gold)'
    }
  }, l.brand), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.3rem',
      color: 'var(--text-1)'
    }
  }, l.name)), /*#__PURE__*/React.createElement("button", {
    onClick: () => remove(l.id),
    "aria-label": "Remover",
    style: {
      background: 'transparent',
      border: 'none',
      color: 'var(--text-4)',
      cursor: 'pointer',
      height: 'fit-content'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "trash-2",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement(QtyStepper, {
    value: l.qty,
    onChange: q => setQty(l.id, q),
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: '1.1rem',
      color: 'var(--text-1)'
    }
  }, BRL(l.price * l.qty)))))), step === 1 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      padding: '22px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.5rem',
      color: 'var(--text-1)',
      margin: 0
    }
  }, "Seus dados e entrega"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Nome completo",
    placeholder: "Seu nome"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "WhatsApp / Telefone",
    placeholder: "(11) 99999-9999"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "E-mail",
    placeholder: "voce@email.com"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "CPF",
    placeholder: "000.000.000-00"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "CEP",
    placeholder: "00000-000"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "N\xFAmero",
    placeholder: "123"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Endere\xE7o",
    placeholder: "Rua, bairro, cidade \u2014 UF"
  })))), step === 2 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px'
    }
  }, [['pix', 'Pix', 'zap', '10% OFF'], ['card', 'Cartão', 'credit-card', 'até 6x']].map(([id, t, ic, tag]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    onClick: () => setPay(id),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      background: pay === id ? 'var(--accent-soft)' : 'var(--surface-card)',
      border: `1.5px solid ${pay === id ? 'var(--gold-400)' : 'var(--border-subtle)'}`
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    size: 22,
    style: {
      color: 'var(--gold-300)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.95rem',
      color: 'var(--text-1)'
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.72rem',
      color: 'var(--pix)'
    }
  }, tag))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '22px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)'
    }
  }, pay === 'pix' ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(PixQR, null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 200,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '1.4rem',
      color: 'var(--text-1)'
    }
  }, "Pague com Pix e ganhe 10%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      color: 'var(--text-3)'
    }
  }, "Escaneie o QR Code ou copie o c\xF3digo. A confirma\xE7\xE3o \xE9 ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--success)'
    }
  }, "imediata"), " via AbacatePay."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
      background: 'var(--ink-900)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 8,
      padding: '10px 12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.72rem',
      color: 'var(--text-3)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      flex: 1
    }
  }, "00020126\u2026AbacatePay\u20265204000053039865802BR"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    size: "sm"
  }, "Copiar")))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "N\xFAmero do cart\xE3o",
    placeholder: "0000 0000 0000 0000"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Validade",
    placeholder: "MM/AA"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "CVV",
    placeholder: "123"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Nome no cart\xE3o",
    placeholder: "Como impresso"
  }))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => step === 0 ? onNav('catalog') : setStep(step - 1),
    style: {
      alignSelf: 'flex-start',
      background: 'transparent',
      border: 'none',
      color: 'var(--text-3)',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "chevron-left",
    size: 16
  }), step === 0 ? 'Continuar comprando' : 'Voltar')), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 92,
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      padding: '24px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-gold)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.5rem',
      color: 'var(--text-1)',
      margin: 0
    }
  }, "Resumo do pedido"), /*#__PURE__*/React.createElement(SummaryRow, {
    label: `Subtotal (${totalQty} ${totalQty > 1 ? 'itens' : 'item'})`,
    value: BRL(subtotal)
  }), bundle > 0 && /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Desconto Leve 2 (15%)",
    value: `− ${BRL(bundle)}`,
    accent: true
  }), /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Frete",
    value: shipping === 0 ? 'Grátis' : BRL(shipping)
  }), pixDisc > 0 && /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Desconto Pix (10%)",
    value: `− ${BRL(pixDisc)}`,
    accent: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-subtle)',
      margin: '4px 0'
    }
  }), /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Total",
    value: BRL(total),
    strong: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      color: 'var(--text-3)'
    }
  }, "ou ", 6, "x de ", BRL(total / 6), " sem juros no cart\xE3o"), step < 2 ? /*#__PURE__*/React.createElement(Btn, {
    variant: "primary",
    size: "lg",
    full: true,
    iconRight: "arrow-right",
    onClick: () => setStep(step + 1)
  }, step === 0 ? 'Finalizar compra' : 'Ir para pagamento') : /*#__PURE__*/React.createElement(Btn, {
    variant: pay === 'pix' ? 'pix' : 'primary',
    size: "lg",
    full: true,
    iconLeft: pay === 'pix' ? 'zap' : 'lock',
    onClick: () => onDone(total, pay)
  }, pay === 'pix' ? 'Confirmar pagamento Pix' : 'Pagar com cartão'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '7px',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.72rem',
      color: 'var(--text-3)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "lock",
    size: 14
  }), "Pagamento criptografado \xB7 AbacatePay"))));
}
function Confirmation({
  total,
  pay,
  onNav
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "lm-container lm-aura",
    style: {
      padding: 'var(--space-9) var(--gutter)',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '18px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 86,
      height: 86,
      borderRadius: '50%',
      background: 'color-mix(in srgb,var(--success) 18%,transparent)',
      border: '1px solid var(--success)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--success)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "check",
    size: 42
  })), /*#__PURE__*/React.createElement("span", {
    className: "lm-eyebrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lm-rule"
  }), "Pedido confirmado"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(2.2rem,4vw,3.2rem)',
      color: 'var(--text-1)',
      margin: 0
    }
  }, "Obrigado! Sua assinatura est\xE1 a caminho."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '1.05rem',
      color: 'var(--text-2)',
      maxWidth: 560,
      margin: 0,
      lineHeight: 1.6
    }
  }, "Recebemos seu pagamento ", pay === 'pix' ? 'via Pix' : 'no cartão', " de ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--gold-200)'
    }
  }, BRL(total)), ". Voc\xEA receber\xE1 a confirma\xE7\xE3o e o c\xF3digo de rastreio no WhatsApp e no e-mail. Pedido ", /*#__PURE__*/React.createElement("b", null, "#LM-20473"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginTop: '6px'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "whatsapp",
    size: "md",
    iconLeft: "message-circle"
  }, "Acompanhar no WhatsApp"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    size: "md",
    onClick: () => onNav('home')
  }, "Voltar \xE0 loja")));
}
Object.assign(window, {
  Cart,
  Confirmation
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Cart.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Catalog.jsx
try { (() => {
/* LM Importados storefront — Catalog / listing page */
const {
  useState
} = React;
function Catalog({
  onOpen,
  onAdd,
  filter,
  query,
  setFilter
}) {
  const [sort, setSort] = useState('relevancia');
  let items = window.LM_PRODUCTS.slice();
  const genders = ['Todos', 'Masculino', 'Feminino', 'Unissex'];
  const activeGender = ['Masculino', 'Feminino', 'Unissex'].includes(filter) ? filter : 'Todos';
  const bestOnly = filter === 'Mais vendidos';
  if (bestOnly) items = items.filter(p => p.bestseller);else if (activeGender !== 'Todos') items = items.filter(p => p.gender === activeGender);
  if (query) {
    const q = query.toLowerCase();
    items = items.filter(p => (p.name + p.brand + p.inspiration + p.gender + p.profile).toLowerCase().includes(q));
  }
  if (sort === 'menor') items.sort((a, b) => a.price - b.price);
  if (sort === 'maior') items.sort((a, b) => b.price - a.price);
  if (sort === 'avaliados') items.sort((a, b) => b.rating - a.rating);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-band)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      padding: 'var(--space-7) var(--gutter) var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Cat\xE1logo completo",
    title: bestOnly ? 'Mais vendidos' : activeGender === 'Todos' ? 'Todas as fragrâncias' : `Perfumes ${activeGender.toLowerCase()}s`,
    subtitle: "Perfumes \xE1rabes 100% originais, com fixa\xE7\xE3o e proje\xE7\xE3o informadas com honestidade."
  }))), /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      padding: 'var(--space-6) var(--gutter) var(--section-y)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px'
    }
  }, genders.map(g => /*#__PURE__*/React.createElement("button", {
    key: g,
    onClick: () => setFilter(g === 'Todos' ? 'Todos' : g),
    style: {
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      fontWeight: 600,
      padding: '9px 18px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--border-gold)',
      background: activeGender === g && !bestOnly ? 'var(--gold-400)' : 'transparent',
      color: activeGender === g && !bestOnly ? 'var(--text-on-gold)' : 'var(--gold-300)',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, g)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setFilter('Mais vendidos'),
    style: {
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      fontWeight: 600,
      padding: '9px 18px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--border-gold)',
      background: bestOnly ? 'var(--gold-400)' : 'transparent',
      color: bestOnly ? 'var(--text-on-gold)' : 'var(--gold-300)'
    }
  }, "\u2605 Mais vendidos")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: 'var(--text-3)'
    }
  }, items.length, " produtos"), /*#__PURE__*/React.createElement("select", {
    value: sort,
    onChange: e => setSort(e.target.value),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: 'var(--text-1)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      padding: '9px 14px',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "relevancia"
  }, "Relev\xE2ncia"), /*#__PURE__*/React.createElement("option", {
    value: "avaliados"
  }, "Mais avaliados"), /*#__PURE__*/React.createElement("option", {
    value: "menor"
  }, "Menor pre\xE7o"), /*#__PURE__*/React.createElement("option", {
    value: "maior"
  }, "Maior pre\xE7o")))), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: 'var(--space-8) 0',
      fontFamily: 'var(--font-sans)',
      color: 'var(--text-3)'
    }
  }, "Nenhum perfume encontrado. Tente outro filtro ou fale no WhatsApp.") : /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-4",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '20px'
    }
  }, items.map(p => /*#__PURE__*/React.createElement(ProductTile, {
    key: p.id,
    p: p,
    onOpen: onOpen,
    onAdd: onAdd
  })))));
}
Object.assign(window, {
  Catalog
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Catalog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Home.jsx
try { (() => {
/* LM Importados storefront — Home page */
const {
  useState,
  useEffect
} = React;
function Hero({
  onNav
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "lm-aura",
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/hero-banner.jpg",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(90deg,var(--ink-950) 8%,color-mix(in srgb,var(--ink-950) 78%,transparent) 42%,color-mix(in srgb,var(--ink-950) 18%,transparent) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg,transparent 60%,var(--ink-900) 100%)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      position: 'relative',
      zIndex: 2,
      padding: 'clamp(3.5rem,8vw,6.5rem) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 680,
      display: 'flex',
      flexDirection: 'column',
      gap: '22px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lm-eyebrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lm-rule"
  }), "Perfumes \xC1rabes Originais"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'var(--t-display)',
      lineHeight: 1.02,
      letterSpacing: '-0.01em',
      color: 'var(--text-1)',
      margin: 0
    }
  }, "A assinatura olfativa que faz voc\xEA ser ", /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'italic',
      color: 'var(--gold-300)'
    }
  }, "lembrado"), "."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--t-lead)',
      color: 'var(--cream-200)',
      lineHeight: 1.5,
      margin: 0,
      maxWidth: 560
    }
  }, "Fragr\xE2ncias \xE1rabes com alta fixa\xE7\xE3o e proje\xE7\xE3o poderosa \u2014 o luxo, a presen\xE7a e os elogios dos importados de grife, por uma fra\xE7\xE3o do pre\xE7o."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '14px',
      marginTop: '6px'
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    variant: "primary",
    size: "lg",
    iconRight: "arrow-right",
    onClick: () => onNav('catalog')
  }, "Explorar Cat\xE1logo"), /*#__PURE__*/React.createElement(Btn, {
    variant: "secondary",
    size: "lg",
    iconLeft: "message-circle"
  }, "Falar no WhatsApp")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '22px',
      marginTop: '14px'
    }
  }, [['shield-check', '100% Originais'], ['flame', 'Fixação 8h+'], ['truck', 'Frete Brasil']].map(([ic, t]) => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      color: 'var(--cream-200)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    size: 18,
    style: {
      color: 'var(--gold-400)'
    }
  }), t))))));
}
function CountdownStrip() {
  const [t, setT] = useState(3 * 3600 + 42 * 60 + 18);
  useEffect(() => {
    const id = setInterval(() => setT(v => v > 0 ? v - 1 : 0), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(t / 3600)).padStart(2, '0');
  const m = String(Math.floor(t % 3600 / 60)).padStart(2, '0');
  const s = String(t % 60).padStart(2, '0');
  const cell = v => /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: '1.1rem',
      color: 'var(--text-on-gold)',
      background: 'var(--ink-950)',
      borderRadius: 8,
      padding: '6px 10px',
      minWidth: 40,
      textAlign: 'center',
      display: 'inline-block'
    }
  }, v);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(90deg,var(--gold-500),var(--gold-300))'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      padding: '14px var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '9px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: '0.95rem',
      color: 'var(--text-on-gold)',
      letterSpacing: '0.02em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "zap",
    size: 18
  }), "OFERTA REL\xC2MPAGO \u2014 10% OFF extra no Pix termina em"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px'
    }
  }, cell(h), /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text-on-gold)'
    }
  }, ":"), cell(m), /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--text-on-gold)'
    }
  }, ":"), cell(s))));
}
function BandRow({
  children,
  band,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: band ? 'var(--surface-band)' : 'var(--surface-page)',
      padding: 'var(--section-y) 0',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-container"
  }, children));
}
function ScentProfiles({
  onNav
}) {
  const profiles = [['Amadeirado', 'flame', 'Cedro, sândalo, oud — presença marcante'], ['Doce / Gourmand', 'candy', 'Baunilha, caramelo — envolvente e elogiado'], ['Cítrico Fresco', 'citrus', 'Bergamota, limão — leve e versátil'], ['Oriental Ambarado', 'sparkles', 'Âmbar, resinas — sofisticado e quente']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Encontre seu estilo",
    title: "Por perfil olfativo"
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-4",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '18px'
    }
  }, profiles.map(([t, ic, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    onClick: () => onNav('catalog'),
    style: {
      cursor: 'pointer',
      padding: '26px 22px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'all var(--dur-base) var(--ease-out)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.borderColor = 'var(--border-gold-strong)';
      e.currentTarget.style.transform = 'var(--lift)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.borderColor = 'var(--border-subtle)';
      e.currentTarget.style.transform = 'none';
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-soft)',
      border: '1px solid var(--border-gold)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--gold-300)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    size: 22
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.4rem',
      color: 'var(--text-1)',
      margin: 0
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: 'var(--text-3)',
      lineHeight: 1.5,
      margin: 0
    }
  }, d)))));
}
function GenderTiles({
  onNav
}) {
  const tiles = [['Masculino', 'Intenso, especiado, marcante', 'asad.jpg'], ['Feminino', 'Doce, cremoso, envolvente', 'yara.jpg'], ['Unissex', 'Sofisticado e compartilhável', 'club-de-nuit-untold.jpg']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Para cada presen\xE7a",
    title: "Compre por g\xEAnero"
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-3",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '18px'
    }
  }, tiles.map(([g, d, img]) => /*#__PURE__*/React.createElement("div", {
    key: g,
    onClick: () => onNav('catalog', g),
    style: {
      position: 'relative',
      cursor: 'pointer',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border-subtle)',
      aspectRatio: '3/2.1',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `../../assets/products/${img}`,
    alt: g,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      filter: 'brightness(0.62)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg,transparent 30%,var(--ink-950) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      alignSelf: 'flex-end',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.8rem',
      color: 'var(--text-1)',
      margin: 0
    }
  }, g), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      color: 'var(--cream-200)'
    }
  }, d), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: 'var(--gold-300)',
      marginTop: '4px'
    }
  }, "Ver cole\xE7\xE3o ", /*#__PURE__*/React.createElement(Icon, {
    n: "arrow-right",
    size: 15
  })))))));
}
function ValueCompare() {
  const rows = [['Preço médio', 'R$ 180 – 220', 'R$ 600 – 1.200'], ['Fixação', 'Alta a Muito Alta (8h+)', 'Alta'], ['Projeção', 'Poderosa', 'Variável'], ['Originalidade', '100% original lacrado', 'Original'], ['Custo-benefício', 'Excelente', 'Baixo']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    align: "center",
    eyebrow: "Vale cada real",
    title: "Mesma presen\xE7a. Uma fra\xE7\xE3o do pre\xE7o.",
    subtitle: "Performance de importado de grife, sem o pre\xE7o de grife. Veja a diferen\xE7a honesta."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-gold)',
      maxWidth: 760,
      margin: '0 auto',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr 1fr'
    }
  }, ['', 'Árabe (LM)', 'Designer de grife'].map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '16px 18px',
      background: i === 1 ? 'linear-gradient(180deg,var(--gold-500),var(--gold-600))' : 'var(--surface-raised)',
      color: i === 1 ? 'var(--text-on-gold)' : 'var(--text-3)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: '0.875rem',
      textAlign: i === 0 ? 'left' : 'center'
    }
  }, h)), rows.map((r, ri) => r.map((c, ci) => /*#__PURE__*/React.createElement("div", {
    key: `${ri}-${ci}`,
    style: {
      padding: '15px 18px',
      borderTop: '1px solid var(--border-subtle)',
      background: ci === 1 ? 'var(--accent-soft)' : 'var(--surface-card)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      fontWeight: ci === 0 ? 600 : 400,
      color: ci === 0 ? 'var(--text-2)' : ci === 1 ? 'var(--gold-200)' : 'var(--text-3)',
      textAlign: ci === 0 ? 'left' : 'center'
    }
  }, c))))));
}
function WhyArabic() {
  const items = [['flame', 'Performance brutal', 'Fixação de 8h+ e rastro que entra no ambiente antes de você. Projeção que designer nenhum entrega por esse preço.'], ['gem', 'Matéria-prima nobre', 'Oud, âmbar, baunilha e resinas de verdade. Concentração de extrait que dura o dia inteiro na pele.'], ['heart-handshake', 'Elogios garantidos', '"Que perfume é esse?" — a pergunta que você vai ouvir. Assinaturas marcantes que ninguém esquece.'], ['wallet', 'Custo-benefício real', 'A mesma presença dos importados de R$800+ por menos de R$220. Luxo acessível, sem abrir mão de nada.']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Por que \xE1rabes",
    title: "O que faz um \xE1rabe valer a pena"
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-4",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '18px'
    }
  }, items.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      padding: '26px 22px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-soft)',
      border: '1px solid var(--border-gold)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--gold-300)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    size: 22
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.35rem',
      color: 'var(--text-1)',
      margin: 0
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      color: 'var(--text-3)',
      lineHeight: 1.55,
      margin: 0
    }
  }, d)))));
}
function Testimonials() {
  const revs = [['Rafael M.', 'Asad — Lattafa', 5, 'Comprei desconfiado e me surpreendi. Fixou o dia inteiro e recebi 3 elogios no primeiro uso. Vale muito.'], ['Juliana S.', 'Yara — Lattafa', 5, 'Meu queridinho. Doce na medida, não enjoa e dura horas. Já é o terceiro que compro aqui.'], ['Diego A.', 'Club de Nuit Intense', 5, 'Chegou rápido, lacrado e original. Projeção absurda pelo preço. Recomendo de olhos fechados.']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Prova social",
    title: "Quem comprou, recomenda",
    subtitle: "Mais de 12.000 frascos entregues no Brasil \u2014 nota m\xE9dia 4,8/5."
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-3",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: '18px'
    }
  }, revs.map(([n, p, r, txt]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      padding: '24px',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement(Rating, {
    value: r,
    size: 16
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: '1.15rem',
      color: 'var(--text-1)',
      lineHeight: 1.45,
      margin: 0
    }
  }, "\u201C", txt, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginTop: '4px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: 'var(--gold-600)',
      color: 'var(--text-on-gold)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: '0.85rem'
    }
  }, n[0]), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      fontWeight: 600,
      color: 'var(--text-1)'
    }
  }, n, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--success)',
      fontSize: '0.7rem',
      fontWeight: 600
    }
  }, "\u2713 Compra verificada")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      color: 'var(--text-3)'
    }
  }, p)))))));
}
function FAQ() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '0.8fr 1.2fr',
      gap: 'var(--space-7)',
      alignItems: 'start'
    },
    className: "lm-faq"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Tirando d\xFAvidas",
    title: "Perguntas frequentes",
    subtitle: "Tudo que voc\xEA precisa saber antes de garantir sua fragr\xE2ncia."
  }), /*#__PURE__*/React.createElement(Accordion, {
    defaultOpen: 0,
    items: [{
      q: 'Os perfumes são realmente originais?',
      a: 'Sim — trabalhamos exclusivamente com perfumes árabes 100% originais e lacrados, das casas Lattafa, Armaf e French Avenue. As comparações com grifes são apenas referência olfativa para você entender o estilo.'
    }, {
      q: 'Não conheço perfumes árabes. Vale a pena?',
      a: 'Os árabes são hoje referência mundial em fixação e projeção. Entregam a presença dos importados de grife por uma fração do preço — por isso viraram febre no Brasil.'
    }, {
      q: 'Tenho medo de não durar na pele.',
      a: 'Nossas fragrâncias têm fixação Alta a Muito Alta; muitas passam de 8h e deixam rastro perceptível. Cada produto traz a fixação e a projeção informadas com honestidade.'
    }, {
      q: 'Não sei qual escolher.',
      a: 'Use os filtros por gênero, ocasião e perfil olfativo, ou chame no WhatsApp: indicamos a fragrância ideal para o seu gosto em minutos.'
    }, {
      q: 'É seguro comprar online?',
      a: 'Pagamento protegido via AbacatePay (Pix e cartão), produto lacrado, nota fiscal e 7 dias de garantia de troca. Mais de 12.000 pedidos entregues.'
    }]
  }));
}
function Home({
  onOpen,
  onAdd,
  onNav
}) {
  const featured = window.LM_PRODUCTS.filter(p => p.bestseller);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Hero, {
    onNav: onNav
  }), /*#__PURE__*/React.createElement(CountdownStrip, null), /*#__PURE__*/React.createElement(BandRow, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: '16px',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Ranking",
    title: "Os mais vendidos"
  }), /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    size: "sm",
    iconRight: "arrow-right",
    onClick: () => onNav('catalog')
  }, "Ver cat\xE1logo completo")), /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-4",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '20px'
    }
  }, featured.map(p => /*#__PURE__*/React.createElement(ProductTile, {
    key: p.id,
    p: p,
    onOpen: onOpen,
    onAdd: onAdd
  })))), /*#__PURE__*/React.createElement(BandRow, {
    band: true
  }, /*#__PURE__*/React.createElement(ScentProfiles, {
    onNav: onNav
  })), /*#__PURE__*/React.createElement(BandRow, null, /*#__PURE__*/React.createElement(GenderTiles, {
    onNav: onNav
  })), /*#__PURE__*/React.createElement(BandRow, {
    band: true
  }, /*#__PURE__*/React.createElement(ValueCompare, null)), /*#__PURE__*/React.createElement(BandRow, null, /*#__PURE__*/React.createElement(WhyArabic, null)), /*#__PURE__*/React.createElement(BandRow, {
    band: true
  }, /*#__PURE__*/React.createElement(Testimonials, null)), /*#__PURE__*/React.createElement(BandRow, null, /*#__PURE__*/React.createElement(FAQ, null)));
}
Object.assign(window, {
  Home,
  BandRow
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Product.jsx
try { (() => {
/* LM Importados storefront — Product detail page */
const {
  useState
} = React;
const BRL = window.LM_BRL;
function StickyBuyBar({
  p,
  qty,
  setQty,
  onAdd
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 0,
      zIndex: 120,
      background: 'color-mix(in srgb,var(--ink-950) 92%,transparent)',
      backdropFilter: 'blur(12px)',
      borderTop: '1px solid var(--border-gold)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '12px var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `../../assets/products/${p.img}`,
    alt: "",
    className: "lm-hide-mobile",
    style: {
      width: 44,
      height: 44,
      objectFit: 'contain'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-hide-mobile",
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.1rem',
      color: 'var(--text-1)'
    }
  }, p.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      color: 'var(--pix)'
    }
  }, BRL(p.pix), " no Pix")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(QtyStepper, {
    value: qty,
    onChange: setQty,
    size: "sm"
  }), /*#__PURE__*/React.createElement(Btn, {
    variant: "primary",
    size: "md",
    iconLeft: "shopping-bag",
    onClick: () => onAdd(p, qty)
  }, "Adicionar \xE0 sacola")));
}
function Product({
  p,
  onAdd,
  onOpen,
  onNav
}) {
  const [qty, setQty] = useState(1);
  const also = window.LM_PRODUCTS.filter(x => x.gender === p.gender && x.id !== p.id).slice(0, 4);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      padding: 'var(--space-5) var(--gutter) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: 'var(--text-3)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      cursor: 'pointer'
    },
    onClick: () => onNav('home')
  }, "In\xEDcio"), /*#__PURE__*/React.createElement(Icon, {
    n: "chevron-right",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      cursor: 'pointer'
    },
    onClick: () => onNav('catalog', p.gender)
  }, p.gender), /*#__PURE__*/React.createElement(Icon, {
    n: "chevron-right",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-2)'
    }
  }, p.name))), /*#__PURE__*/React.createElement("div", {
    className: "lm-container lm-pdp",
    style: {
      padding: 'var(--space-6) var(--gutter) var(--section-y)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-8)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 92
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-aura",
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--border-gold)',
      background: 'radial-gradient(60% 55% at 50% 40%,color-mix(in srgb,var(--gold-400) 22%,transparent),transparent 70%),var(--ink-850)',
      aspectRatio: '1/1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '34px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 18,
      left: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: p.badge.variant
  }, p.badge.label)), p.compareAt && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 18,
      right: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "sale"
  }, "\u2212", Math.round((1 - p.price / p.compareAt) * 100), "%")), /*#__PURE__*/React.createElement("img", {
    src: `../../assets/products/${p.img}`,
    alt: p.name,
    style: {
      maxHeight: '100%',
      maxWidth: '72%',
      objectFit: 'contain',
      filter: 'drop-shadow(var(--shadow-product))'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '10px',
      marginTop: '14px'
    }
  }, [p.img, also[0]?.img, also[1]?.img].filter(Boolean).map((im, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 76,
      height: 76,
      borderRadius: 'var(--radius-sm)',
      border: `1px solid ${i === 0 ? 'var(--border-gold-strong)' : 'var(--border-subtle)'}`,
      background: 'var(--ink-850)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '8px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `../../assets/products/${im}`,
    alt: "",
    style: {
      maxHeight: '100%',
      maxWidth: '100%',
      objectFit: 'contain'
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      fontWeight: 600,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--text-gold)'
    }
  }, p.brand, " \xB7 ", p.gender), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 'clamp(2.4rem,4vw,3.4rem)',
      lineHeight: 1.04,
      color: 'var(--text-1)',
      margin: 0
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement(Rating, {
    value: p.rating,
    count: p.reviews,
    size: 17,
    showScore: true
  }), /*#__PURE__*/React.createElement(Badge, {
    variant: "stock"
  }, "Em estoque"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9rem',
      color: 'var(--text-3)'
    }
  }, "Inspira\xE7\xE3o olfativa: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-1)',
      fontWeight: 600
    }
  }, p.inspiration)), /*#__PURE__*/React.createElement(Price, {
    p: p,
    size: "lg",
    showInstallments: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-md)',
      border: '1px dashed var(--border-gold-strong)',
      background: 'var(--accent-soft)',
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "gift",
    size: 22,
    style: {
      color: 'var(--gold-300)',
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.85rem',
      color: 'var(--text-2)'
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--gold-200)'
    }
  }, "Leve 2, ganhe 15% OFF"), " no carrinho. Combine com um feminino ou unissex e economize ainda mais.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(QtyStepper, {
    value: qty,
    onChange: setQty
  }), /*#__PURE__*/React.createElement(Btn, {
    variant: "primary",
    size: "lg",
    iconLeft: "shopping-bag",
    onClick: () => onAdd(p, qty),
    style: {
      flex: 1,
      minWidth: 220
    }
  }, "Adicionar \xE0 sacola")), /*#__PURE__*/React.createElement(Btn, {
    variant: "whatsapp",
    size: "md",
    iconLeft: "message-circle",
    full: true
  }, "Tirar d\xFAvida no WhatsApp"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '14px',
      padding: '16px 0',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(TrustBadge, {
    icon: "shield-check",
    title: "100% Original",
    subtitle: "Lacrado, com nota fiscal"
  }), /*#__PURE__*/React.createElement(TrustBadge, {
    icon: "truck",
    title: "Envio em 24h",
    subtitle: "Receba em 3\u20137 dias \xFAteis"
  }), /*#__PURE__*/React.createElement(TrustBadge, {
    icon: "badge-percent",
    title: "10% OFF no Pix",
    subtitle: "Aprova\xE7\xE3o imediata"
  }), /*#__PURE__*/React.createElement(TrustBadge, {
    icon: "refresh-ccw",
    title: "Troca garantida",
    subtitle: "7 dias para trocar"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement(Tag, null, "Fixa\xE7\xE3o: ", p.fixacao), /*#__PURE__*/React.createElement(Tag, null, "Proje\xE7\xE3o: ", p.projecao), /*#__PURE__*/React.createElement(Tag, null, "Ocasi\xE3o: ", p.ocasiao), /*#__PURE__*/React.createElement(Tag, null, p.profile)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      marginTop: '4px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.5rem',
      color: 'var(--text-1)',
      margin: 0
    }
  }, "Sobre a fragr\xE2ncia"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.95rem',
      color: 'var(--text-2)',
      lineHeight: 1.65,
      margin: 0
    }
  }, p.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8rem',
      fontWeight: 600,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-gold)'
    }
  }, "Notas olfativas"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.95rem',
      color: 'var(--text-2)',
      lineHeight: 1.6,
      margin: '8px 0 0'
    }
  }, p.notas))))), /*#__PURE__*/React.createElement(BandRow, {
    band: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: '16px',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Combina com voc\xEA",
    title: "Voc\xEA tamb\xE9m vai amar"
  }), /*#__PURE__*/React.createElement(Btn, {
    variant: "ghost",
    size: "sm",
    iconRight: "arrow-right",
    onClick: () => onNav('catalog', p.gender)
  }, "Ver mais ", p.gender.toLowerCase(), "s")), /*#__PURE__*/React.createElement("div", {
    className: "lm-grid-4",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '20px'
    }
  }, also.map(x => /*#__PURE__*/React.createElement(ProductTile, {
    key: x.id,
    p: x,
    onOpen: onOpen,
    onAdd: onAdd
  })))), /*#__PURE__*/React.createElement(BandRow, null, /*#__PURE__*/React.createElement("div", {
    className: "lm-faq",
    style: {
      display: 'grid',
      gridTemplateColumns: '0.8fr 1.2fr',
      gap: 'var(--space-7)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Antes de comprar",
    title: "Perguntas sobre este perfume"
  }), /*#__PURE__*/React.createElement(Accordion, {
    defaultOpen: 0,
    items: [{
      q: 'Este perfume é original?',
      a: `Sim. O ${p.name} da ${p.brand} é 100% original, lacrado e enviado com nota fiscal.`
    }, {
      q: 'Quanto tempo dura na pele?',
      a: `Fixação ${p.fixacao} e projeção ${p.projecao} — ideal para ${p.ocasiao.toLowerCase()}. A maioria dos clientes relata 8h+ de duração.`
    }, {
      q: 'Qual o prazo de entrega?',
      a: 'Despachamos em até 24h úteis. A entrega leva de 3 a 7 dias úteis para a maior parte do Brasil, com código de rastreio.'
    }]
  }))), /*#__PURE__*/React.createElement(StickyBuyBar, {
    p: p,
    qty: qty,
    setQty: setQty,
    onAdd: onAdd
  }));
}
Object.assign(window, {
  Product
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Product.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/chrome.jsx
try { (() => {
/* LM Importados storefront — chrome: announcement bar, header, footer, floats */
const {
  useState,
  useEffect
} = React;
function AnnouncementBar() {
  const msgs = ['FRETE GRÁTIS acima de R$199 · Brasil inteiro', 'PIX com 10% OFF · aprovação na hora', 'Cupom BEMVINDO10 na primeira compra'];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % msgs.length), 3500);
    return () => clearInterval(t);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(90deg,var(--gold-600),var(--gold-400),var(--gold-600))',
      color: 'var(--text-on-gold)',
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      fontWeight: 600,
      letterSpacing: '0.08em',
      padding: '8px 16px',
      textTransform: 'uppercase'
    }
  }, msgs[i]);
}
function Header({
  cartCount,
  onNav,
  onCart,
  query,
  setQuery
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 200,
      background: 'color-mix(in srgb,var(--ink-950) 88%,transparent)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border-gold)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-container",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      height: 72
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => onNav('home'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '11px',
      cursor: 'pointer',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lm-mark.svg",
    alt: "LM",
    style: {
      width: 38,
      height: 38,
      filter: 'drop-shadow(var(--glow-gold))'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.4rem',
      color: 'var(--gold-400)'
    }
  }, "LM Importados"), /*#__PURE__*/React.createElement("small", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.5rem',
      letterSpacing: '0.34em',
      textTransform: 'uppercase',
      color: 'var(--text-3)',
      marginTop: 3
    }
  }, "Perfumes \xC1rabes"))), /*#__PURE__*/React.createElement("nav", {
    className: "lm-desktop-nav",
    style: {
      display: 'flex',
      gap: '26px',
      marginLeft: '12px'
    }
  }, ['Masculino', 'Feminino', 'Unissex', 'Mais vendidos'].map(x => /*#__PURE__*/React.createElement("a", {
    key: x,
    onClick: () => onNav('catalog', x),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      fontWeight: 500,
      color: 'var(--text-2)',
      cursor: 'pointer',
      letterSpacing: '0.01em'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--gold-300)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--text-2)'
  }, x))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-search",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '9px',
      height: 42,
      padding: '0 16px',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      width: 260
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "search",
    size: 17,
    style: {
      color: 'var(--text-3)'
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: query,
    onChange: e => {
      setQuery(e.target.value);
      onNav('catalog');
    },
    placeholder: "Buscar fragr\xE2ncia...",
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      color: 'var(--text-1)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onCart,
    "aria-label": "Sacola",
    style: {
      position: 'relative',
      width: 44,
      height: 44,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-pill)',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--text-1)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "shopping-bag",
    size: 22
  }), cartCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      right: 2,
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--gold-400)',
      color: 'var(--text-on-gold)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.625rem',
      fontWeight: 700,
      borderRadius: 'var(--radius-pill)',
      border: '2px solid var(--surface-page)'
    }
  }, cartCount))));
}
function Footer({
  onNav
}) {
  const col = (title, links) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      fontWeight: 600,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--text-gold)'
    }
  }, title), links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      color: 'var(--text-3)',
      cursor: 'pointer'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--gold-300)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--text-3)'
  }, l)));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ink-950)',
      borderTop: '1px solid var(--border-gold)',
      paddingTop: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lm-container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: '20px',
      marginBottom: 'var(--space-7)'
    }
  }, [['shield-check', '100% Original', 'Lacrado e autêntico'], ['truck', 'Frete para todo o Brasil', 'Grátis acima de R$199'], ['lock', 'Pagamento seguro', 'Pix & cartão via AbacatePay'], ['refresh-ccw', 'Troca facilitada', '7 dias de garantia']].map(([ic, t, s]) => /*#__PURE__*/React.createElement(TrustBadge, {
    key: t,
    icon: ic,
    title: t,
    subtitle: s
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-subtle)',
      margin: '0 0 var(--space-7)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "lm-foot-grid",
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: '30px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      maxWidth: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lm-mark.svg",
    alt: "LM",
    style: {
      width: 34,
      height: 34
    }
  }), /*#__PURE__*/React.createElement("b", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.3rem',
      color: 'var(--gold-400)'
    }
  }, "LM Importados")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      color: 'var(--text-3)',
      lineHeight: 1.6,
      margin: 0
    }
  }, "Perfumes \xE1rabes originais, com alta fixa\xE7\xE3o e proje\xE7\xE3o poderosa. Sua assinatura olfativa por uma fra\xE7\xE3o do pre\xE7o dos importados de grife."), /*#__PURE__*/React.createElement(Btn, {
    variant: "whatsapp",
    size: "sm",
    iconLeft: "message-circle",
    style: {
      alignSelf: 'flex-start'
    }
  }, "Falar no WhatsApp")), col('Catálogo', ['Masculino', 'Feminino', 'Unissex', 'Mais vendidos', 'Lançamentos']), col('Ajuda', ['Como escolher', 'Rastrear pedido', 'Trocas e devoluções', 'Autenticidade', 'Fale conosco']), col('Institucional', ['Sobre nós', 'Política de privacidade', 'Termos de uso', 'Política de entrega'])), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '14px',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 'var(--space-7) 0 var(--space-6)',
      marginTop: 'var(--space-7)',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      color: 'var(--text-4)'
    }
  }, "\xA9 2026 LM Importados \xB7 Perfumes \xC1rabes Originais \xB7 CNPJ 00.000.000/0001-00"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center'
    }
  }, ['Pix', 'Visa', 'Master', 'Elo', 'Boleto'].map(m => /*#__PURE__*/React.createElement("span", {
    key: m,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.6875rem',
      fontWeight: 600,
      color: 'var(--text-3)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 6,
      padding: '5px 9px'
    }
  }, m))))));
}
function FloatingWhatsApp() {
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    "aria-label": "WhatsApp",
    style: {
      position: 'fixed',
      right: 22,
      bottom: 22,
      zIndex: 300,
      width: 60,
      height: 60,
      borderRadius: '50%',
      background: 'linear-gradient(135deg,var(--whatsapp),var(--whatsapp-700))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      boxShadow: '0 12px 30px color-mix(in srgb,var(--whatsapp) 40%,transparent)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "message-circle",
    size: 28
  }));
}
Object.assign(window, {
  AnnouncementBar,
  Header,
  Footer,
  FloatingWhatsApp
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/data.js
try { (() => {
/* ===========================================================================
   LM Importados — demo catalog data (BRL).
   Prices are PLAUSIBLE DEMO values for the entry / mid-premium Arabic niche.
   All editable — keep them in a structure like this (or a CMS / JSON) in prod.
   Pricing ladder: compareAt (anchor) → price (promo) → pix (~10% off) → 6x.
   =========================================================================== */
(function () {
  const pix = p => Math.round(p * 0.9 * 100) / 100;
  const P = [{
    id: 'asad',
    name: 'Asad',
    brand: 'Lattafa',
    gender: 'Masculino',
    img: 'asad.jpg',
    inspiration: 'Sauvage Elixir — Dior',
    price: 199.90,
    compareAt: 289.90,
    rating: 4.8,
    reviews: 213,
    bestseller: true,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Amadeirado Especiado',
    fixacao: 'Muito Alta',
    projecao: 'Alta',
    ocasiao: 'Noite',
    notas: 'Pimenta preta, tabaco, abacaxi, patchouli, café, baunilha e âmbar.',
    desc: 'Uma assinatura masculina intensa e sofisticada — especiarias nobres, tabaco e âmbar para quem quer marcar presença e ser lembrado.'
  }, {
    id: 'club-de-nuit-intense',
    name: 'Club de Nuit Intense',
    brand: 'Armaf',
    gender: 'Masculino',
    img: 'club-de-nuit-intense.jpg',
    inspiration: 'Aventus — Creed',
    price: 209.90,
    compareAt: 319.90,
    rating: 4.9,
    reviews: 487,
    bestseller: true,
    badge: {
      label: 'Mais vendido',
      variant: 'bestseller'
    },
    profile: 'Frutado Amadeirado',
    fixacao: 'Muito Alta',
    projecao: 'Alta',
    ocasiao: 'Versátil',
    notas: 'Abacaxi, limão, bergamota, groselha preta, vidoeiro, jasmim, almíscar e baunilha.',
    desc: 'O fenômeno mundial: abacaxi cintilante, fundo amadeirado e defumado. Elegante, versátil e absurdamente elogiado — performance de importado de grife.'
  }, {
    id: 'the-kingdom',
    name: 'The Kingdom',
    brand: 'Lattafa',
    gender: 'Masculino',
    img: 'the-kingdom.jpg',
    inspiration: 'Le Male Elixir — Jean Paul Gaultier',
    price: 184.90,
    compareAt: 259.90,
    rating: 4.7,
    reviews: 156,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Aromático Doce',
    fixacao: 'Muito Alta',
    projecao: 'Muito Alta',
    ocasiao: 'Encontros',
    notas: 'Lavanda, hortelã, sálvia, baunilha, tabaco, fava tonka e benjoim.',
    desc: 'Frescor aromático que abre sedutor e fecha quente, com baunilha e tabaco. Feito para encontros e noites que você quer prolongar.'
  }, {
    id: 'mandarin-sky',
    name: 'Odyssey Mandarin Sky',
    brand: 'Armaf',
    gender: 'Masculino',
    img: 'mandarin-sky.jpg',
    inspiration: 'Scandal — Jean Paul Gaultier',
    price: 174.90,
    compareAt: 244.90,
    rating: 4.6,
    reviews: 98,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Cítrico Doce',
    fixacao: 'Alta',
    projecao: 'Poderosa',
    ocasiao: 'Noite',
    notas: 'Mandarina, laranja, bergamota, caramelo e fava tonka.',
    desc: 'Cítrico vibrante que desliza para um fundo doce e amadeirado. Moderno, envolvente e cheio de assinatura.'
  }, {
    id: 'asad-elixir',
    name: 'Asad Elixir',
    brand: 'Lattafa',
    gender: 'Masculino',
    img: 'asad-elixir.jpg',
    inspiration: 'Boss Bottled Absolu — Hugo Boss',
    price: 189.90,
    compareAt: 269.90,
    rating: 4.7,
    reviews: 121,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Oriental Ambarado',
    fixacao: 'Muito Alta',
    projecao: 'Alta',
    ocasiao: 'Noite',
    notas: 'Tabaco, baunilha cremosa e resinas ambaradas.',
    desc: 'A versão mais intensa e envolvente do Asad: especiarias, baunilha cremosa e resinas para uma presença poderosa e elegante.'
  }, {
    id: 'club-urban',
    name: 'Club de Nuit Urban Man Elixir',
    brand: 'Armaf',
    gender: 'Masculino',
    img: 'club-urban.jpg',
    inspiration: 'Sauvage — Dior',
    price: 199.90,
    compareAt: 284.90,
    rating: 4.8,
    reviews: 175,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Cítrico Amadeirado',
    fixacao: 'Alta',
    projecao: 'Poderosa',
    ocasiao: 'Noite',
    notas: 'Bergamota, pimenta rosa, lavanda, âmbar, patchouli e cedro.',
    desc: 'Cítrico-amadeirado moderno com um toque especiado. Limpo, marcante e perfeito para a noite.'
  }, {
    id: 'fakhar-black',
    name: 'Fakhar Black',
    brand: 'Lattafa',
    gender: 'Masculino',
    img: 'fakhar-black.jpg',
    inspiration: 'Y Eau de Parfum — Yves Saint Laurent',
    price: 164.90,
    compareAt: 229.90,
    rating: 4.6,
    reviews: 87,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Fresco Amadeirado',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Trabalho',
    notas: 'Maçã, bergamota e gengibre sobre fundo amadeirado.',
    desc: 'Fresco, frutado e refinado. O coringa para o dia a dia e o trabalho, com elegância discreta.'
  }, {
    id: 'yara',
    name: 'Yara',
    brand: 'Lattafa',
    gender: 'Feminino',
    img: 'yara.jpg',
    inspiration: 'Bombshell — Victoria\u2019s Secret',
    price: 169.90,
    compareAt: 239.90,
    rating: 4.9,
    reviews: 612,
    bestseller: true,
    badge: {
      label: 'Mais vendido',
      variant: 'bestseller'
    },
    profile: 'Doce Cremoso',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Versátil',
    notas: 'Baunilha, frutas tropicais, almíscar e notas florais.',
    desc: 'O queridinho do Brasil: doce, cremoso e elegante. Envolvente do dia à noite e impossível de passar despercebido.'
  }, {
    id: 'yara-elixir',
    name: 'Yara Elixir',
    brand: 'Lattafa',
    gender: 'Feminino',
    img: 'yara-elixir.jpg',
    inspiration: 'Her Elixir — Burberry',
    price: 184.90,
    compareAt: 254.90,
    rating: 4.8,
    reviews: 248,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Gourmand Frutado',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Encontros',
    notas: 'Frutas vermelhas, rosas e baunilha oriental.',
    desc: 'Frutas vermelhas suculentas e baunilha cremosa. Um gourmand moderno, marcante e perfeito para encontros.'
  }, {
    id: 'yara-moi',
    name: 'Yara Moi',
    brand: 'Lattafa',
    gender: 'Feminino',
    img: 'yara-moi.jpg',
    inspiration: 'Perfect Intense — Marc Jacobs',
    price: 179.90,
    compareAt: 249.90,
    rating: 4.8,
    reviews: 194,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Floral Gourmand',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Versátil',
    notas: 'Jasmim, pêssego, caramelo e sândalo.',
    desc: 'Flores delicadas, frutas aveludadas e um fundo quente de caramelo e madeiras. Confortável, elegante e muito feminino.'
  }, {
    id: 'afeef',
    name: 'Afeef',
    brand: 'Lattafa',
    gender: 'Feminino',
    img: 'afeef.jpg',
    inspiration: 'Kirke — Tiziana Terenzi',
    price: 174.90,
    compareAt: 244.90,
    rating: 4.7,
    reviews: 103,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Frutado Floral',
    fixacao: 'Muito Alta',
    projecao: 'Alta',
    ocasiao: 'Eventos',
    notas: 'Pêssego, pimenta rosa e bergamota sobre flores brancas.',
    desc: 'Luxuoso e irresistível: frutas suculentas, flores brancas e base cremosa adocicada. Sofisticação para eventos.'
  }, {
    id: 'angham',
    name: 'Angham',
    brand: 'Lattafa',
    gender: 'Feminino',
    img: 'angham.jpg',
    inspiration: 'Goddess — Burberry',
    price: 169.90,
    compareAt: 234.90,
    rating: 4.7,
    reviews: 76,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Especiado Gourmand',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Versátil',
    notas: 'Gengibre, mandarina e pimenta rosa sobre fundo gourmand.',
    desc: 'Notas especiadas, florais e gourmand em equilíbrio. Moderno, confortável e com assinatura refinada.'
  }, {
    id: 'atheeri',
    name: 'Atheeri',
    brand: 'Lattafa',
    gender: 'Feminino',
    img: 'atheeri.jpg',
    inspiration: 'Flora Gorgeous Orchid — Gucci',
    price: 164.90,
    compareAt: 229.90,
    rating: 4.6,
    reviews: 64,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Floral Frutado',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Dia a dia',
    notas: 'Flor de maracujá, orquídea, jasmim e baunilha.',
    desc: 'Radiante e alegre: flores delicadas, frutas exóticas e baunilha cremosa. Elogios garantidos no dia a dia.'
  }, {
    id: 'club-de-nuit-woman',
    name: 'Club de Nuit Woman',
    brand: 'Armaf',
    gender: 'Feminino',
    img: 'club-de-nuit-woman.jpg',
    inspiration: 'Coco Mademoiselle — Chanel',
    price: 179.90,
    compareAt: 249.90,
    rating: 4.7,
    reviews: 142,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Floral Frutado',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Eventos',
    notas: 'Laranja, bergamota, rosa, jasmim, patchouli e baunilha.',
    desc: 'Elegância atemporal: floral frutado chique para jantares, reuniões e eventos especiais.'
  }, {
    id: 'club-de-nuit-untold',
    name: 'Club de Nuit Untold',
    brand: 'Armaf',
    gender: 'Unissex',
    img: 'club-de-nuit-untold.jpg',
    inspiration: 'Baccarat Rouge 540 — MFK',
    price: 199.90,
    compareAt: 299.90,
    rating: 4.9,
    reviews: 398,
    bestseller: true,
    badge: {
      label: 'Mais vendido',
      variant: 'bestseller'
    },
    profile: 'Ambarado Doce',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Especial',
    notas: 'Açafrão, âmbar, madeira, almíscar e notas doces.',
    desc: 'O lendário âmbar adocicado que todo mundo pergunta "que perfume é esse?". Sofisticado, marcante e único.'
  }, {
    id: 'vulcan-feu',
    name: 'Vulcan Feu',
    brand: 'French Avenue',
    gender: 'Unissex',
    img: 'vulcan-feu.jpg',
    inspiration: 'God of Fire — SHL 777',
    price: 219.90,
    compareAt: 309.90,
    rating: 4.8,
    reviews: 167,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Tropical Frutado',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Noites especiais',
    notas: 'Manga, limão, gengibre, ruibarbo, jasmim, pimenta rosa e pralinê.',
    desc: 'Tropical premium e vibrante: manga suculenta, gengibre e pralinê. Compartilhável, sofisticado e cheio de personalidade.'
  }, {
    id: 'art-of-arabia',
    name: 'Art of Arabia III',
    brand: 'Lattafa',
    gender: 'Unissex',
    img: 'art-of-arabia.jpg',
    inspiration: 'The One Luminous Night — Dolce & Gabbana',
    price: 189.90,
    compareAt: 264.90,
    rating: 4.7,
    reviews: 91,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Oriental Ambarado',
    fixacao: 'Muito Alta',
    projecao: 'Alta',
    ocasiao: 'Especial',
    notas: 'Tâmaras, tabaco, sândalo, mirra, baunilha e fava tonka.',
    desc: 'Misterioso e luxuoso: tâmaras, tabaco e resinas orientais para uma assinatura rica e exclusiva.'
  }, {
    id: 'badee-amethyst',
    name: 'Badee Al Oud Amethyst',
    brand: 'Lattafa',
    gender: 'Unissex',
    img: 'badee-amethyst.jpg',
    inspiration: 'Atomic Rose — Initio',
    price: 209.90,
    compareAt: 294.90,
    rating: 4.8,
    reviews: 134,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Rosa Oud',
    fixacao: 'Alta',
    projecao: 'Alta',
    ocasiao: 'Especial',
    notas: 'Pimenta rosa, rosa turca, jasmim, oud, âmbar e baunilha.',
    desc: 'Rosas luxuosas e oud elegante com baunilha cremosa. Sensual, refinado e extremamente envolvente.'
  }, {
    id: 'badee-glory',
    name: 'Badee Al Oud for Glory',
    brand: 'Lattafa',
    gender: 'Unissex',
    img: 'badee-glory.jpg',
    inspiration: 'Oud for Greatness — Initio',
    price: 214.90,
    compareAt: 299.90,
    rating: 4.8,
    reviews: 119,
    badge: {
      label: '100% Original',
      variant: 'selo'
    },
    profile: 'Oud Especiado',
    fixacao: 'Extremamente Alta',
    projecao: 'Alta',
    ocasiao: 'Especial',
    notas: 'Açafrão, noz-moscada, lavanda, oud, patchouli e almíscar.',
    desc: 'Oud poderoso e especiado, com fixação extrema. Para quem quer presença imponente e duradoura.'
  }];

  // attach pix + installment to each
  P.forEach(p => {
    p.pix = pix(p.price);
    p.installments = 6;
  });
  window.LM_PRODUCTS = P;
  window.LM_BY_ID = Object.fromEntries(P.map(p => [p.id, p]));
  window.LM_BRL = n => 'R$ ' + n.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/data.js", error: String((e && e.message) || e) }); }

// ui_kits/storefront/ui.jsx
try { (() => {
/* LM Importados storefront — shared UI primitives & chrome (self-contained).
   Mirrors components/core/* cosmetically; uses design tokens from styles.css. */
const {
  useState,
  useEffect,
  useRef
} = React;
const BRL = window.LM_BRL;
// React-safe icon: builds an inline SVG React fully owns (no DOM mutation / createIcons).
const Icon = ({
  n,
  size = 20,
  style
}) => {
  const pascal = String(n).split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const node = (window.lucide && window.lucide.icons || {})[pascal] || [];
  const inner = node.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}></${tag}>`).join('');
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'block',
      flex: 'none',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: inner
    }
  });
};

/* ---------------------------------------------------------------- Button */
function Btn({
  children,
  variant = 'primary',
  size = 'md',
  full,
  iconLeft,
  iconRight,
  onClick,
  disabled,
  style = {}
}) {
  const [h, setH] = useState(false);
  const sizes = {
    sm: '9px 18px',
    md: '13px 26px',
    lg: '17px 36px'
  };
  const fs = {
    sm: '0.8125rem',
    md: '0.9375rem',
    lg: '1.0625rem'
  };
  const V = {
    primary: {
      background: 'linear-gradient(180deg,var(--gold-300),var(--gold-500))',
      color: 'var(--text-on-gold)',
      border: '1.5px solid var(--gold-400)',
      boxShadow: h ? 'var(--glow-gold),var(--shadow-md)' : 'var(--shadow-gold)'
    },
    secondary: {
      background: h ? 'var(--accent-soft)' : 'transparent',
      color: 'var(--gold-200)',
      border: '1.5px solid var(--border-gold-strong)'
    },
    ghost: {
      background: 'transparent',
      color: h ? 'var(--gold-300)' : 'var(--text-2)',
      border: '1.5px solid transparent'
    },
    dark: {
      background: 'var(--surface-raised)',
      color: 'var(--text-1)',
      border: '1.5px solid var(--border-subtle)'
    },
    whatsapp: {
      background: 'linear-gradient(135deg,var(--whatsapp),var(--whatsapp-700))',
      color: '#fff',
      border: '1.5px solid transparent',
      boxShadow: '0 12px 26px color-mix(in srgb,var(--whatsapp) 26%,transparent)'
    },
    pix: {
      background: 'linear-gradient(135deg,var(--pix),var(--pix-700))',
      color: '#04302a',
      border: '1.5px solid transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      letterSpacing: 'var(--ls-button)',
      lineHeight: 1,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.55em',
      padding: sizes[size],
      fontSize: fs[size],
      borderRadius: 'var(--radius-pill)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      width: full ? '100%' : 'auto',
      opacity: disabled ? 0.45 : 1,
      transform: h && !disabled ? 'var(--lift)' : 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      ...V[variant],
      ...style
    }
  }, iconLeft && /*#__PURE__*/React.createElement(Icon, {
    n: iconLeft,
    size: 18
  }), children, iconRight && /*#__PURE__*/React.createElement(Icon, {
    n: iconRight,
    size: 18
  }));
}

/* ---------------------------------------------------------------- Badge / Tag */
function Badge({
  children,
  variant = 'selo',
  style = {}
}) {
  const V = {
    selo: {
      background: 'var(--gold-400)',
      color: 'var(--text-on-gold)'
    },
    sale: {
      background: 'var(--sale)',
      color: '#fff'
    },
    bestseller: {
      background: 'linear-gradient(180deg,var(--gold-300),var(--gold-500))',
      color: 'var(--text-on-gold)'
    },
    new: {
      background: 'var(--surface-raised)',
      color: 'var(--gold-300)',
      border: '1px solid var(--border-gold)'
    },
    stock: {
      background: 'color-mix(in srgb,var(--success) 16%,transparent)',
      color: 'var(--success)',
      border: '1px solid color-mix(in srgb,var(--success) 40%,transparent)'
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: '0.6875rem',
      letterSpacing: '0.04em',
      lineHeight: 1,
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.4em',
      padding: '7px 12px',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...V[variant],
      ...style
    }
  }, children);
}
function Tag({
  children,
  tone = 'outline',
  check,
  style = {}
}) {
  const T = {
    outline: {
      color: 'var(--gold-300)',
      border: '1px solid var(--border-gold)',
      background: 'var(--accent-soft)'
    },
    plain: {
      color: 'var(--text-2)',
      border: '1px solid var(--border-subtle)',
      background: 'transparent'
    },
    solid: {
      color: 'var(--text-on-gold)',
      border: '1px solid var(--gold-400)',
      background: 'var(--gold-400)',
      fontWeight: 600
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      lineHeight: 1,
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.45em',
      padding: '8px 14px',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...T[tone],
      ...style
    }
  }, check && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--gold-400)',
      fontWeight: 700
    }
  }, "\u2713"), children);
}

/* ---------------------------------------------------------------- Rating */
function Rating({
  value = 5,
  count,
  size = 16,
  showScore,
  style
}) {
  const stars = [0, 1, 2, 3, 4].map(i => Math.max(0, Math.min(1, value - i)));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: '2px'
    }
  }, stars.map((f, i) => /*#__PURE__*/React.createElement("svg", {
    key: i,
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: `s${i}-${f}`
  }, /*#__PURE__*/React.createElement("stop", {
    offset: `${f * 100}%`,
    stopColor: "var(--star)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: `${f * 100}%`,
    stopColor: "var(--ink-500)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.4l-5.8 3 1.1-6.47L2.6 9.35l6.5-.95L12 2.5z",
    fill: f >= 1 ? 'var(--star)' : f <= 0 ? 'var(--ink-500)' : `url(#s${i}-${f})`
  })))), showScore && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      fontWeight: 600,
      color: 'var(--text-1)'
    }
  }, value.toFixed(1)), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '0.8125rem',
      color: 'var(--text-3)'
    }
  }, "(", count, ")"));
}

/* ---------------------------------------------------------------- Price */
function Price({
  p,
  size = 'md',
  showInstallments,
  style
}) {
  const S = {
    sm: {
      now: '1.25rem',
      sub: '0.75rem'
    },
    md: {
      now: '1.75rem',
      sub: '0.8125rem'
    },
    lg: {
      now: 'clamp(2rem,3vw,2.6rem)',
      sub: '0.9375rem'
    }
  }[size];
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '10px',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: S.now,
      fontWeight: 600,
      color: 'var(--text-1)',
      letterSpacing: '-0.01em'
    }
  }, BRL(p.price)), p.compareAt && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: S.sub,
      color: 'var(--text-4)',
      textDecoration: 'line-through'
    }
  }, BRL(p.compareAt)), off > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: S.sub,
      color: 'var(--sale)',
      fontWeight: 700
    }
  }, "\u2212", off, "%")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: S.sub,
      color: 'var(--pix)',
      fontWeight: 600
    }
  }, BRL(p.pix), " no Pix"), showInstallments && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: S.sub,
      color: 'var(--text-3)'
    }
  }, "ou ", p.installments, "x de ", BRL(p.price / p.installments), " sem juros"));
}

/* ---------------------------------------------------------------- SectionHeader */
function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      maxWidth: align === 'center' ? '640px' : 'none',
      marginInline: align === 'center' ? 'auto' : 0,
      ...style
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--t-eyebrow)',
      fontWeight: 500,
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-gold)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      height: 1,
      width: 32,
      background: 'linear-gradient(90deg,var(--gold-500),transparent)'
    }
  }), eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      color: 'var(--text-1)',
      fontSize: 'var(--t-h2)',
      lineHeight: 'var(--lh-tight)',
      letterSpacing: 'var(--ls-display)',
      margin: 0
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '1.0625rem',
      color: 'var(--text-3)',
      lineHeight: 'var(--lh-normal)',
      margin: 0
    }
  }, subtitle));
}

/* ---------------------------------------------------------------- TrustBadge */
function TrustBadge({
  icon,
  title,
  subtitle,
  layout = 'row',
  style
}) {
  const col = layout === 'col';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: col ? 'column' : 'row',
      alignItems: col ? 'center' : 'flex-start',
      textAlign: col ? 'center' : 'left',
      gap: col ? '10px' : '12px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      width: 42,
      height: 42,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--accent-soft)',
      border: '1px solid var(--border-gold)',
      color: 'var(--gold-300)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.875rem',
      fontWeight: 600,
      color: 'var(--text-1)'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.75rem',
      color: 'var(--text-3)',
      lineHeight: 1.4
    }
  }, subtitle)));
}

/* ---------------------------------------------------------------- QtyStepper */
function QtyStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'md'
}) {
  const d = size === 'sm' ? {
    b: 30,
    w: 34
  } : {
    b: 40,
    w: 44
  };
  const bs = {
    width: d.b,
    height: d.b,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    border: 'none',
    color: 'var(--gold-300)',
    fontSize: '1.25rem',
    cursor: 'pointer',
    lineHeight: 1
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: bs,
    onClick: () => onChange(Math.max(min, value - 1))
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: d.w,
      textAlign: 'center',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      color: 'var(--text-1)'
    }
  }, value), /*#__PURE__*/React.createElement("button", {
    style: bs,
    onClick: () => onChange(Math.min(max, value + 1))
  }, "+"));
}

/* ---------------------------------------------------------------- Accordion */
function Accordion({
  items,
  defaultOpen = -1
}) {
  const [open, setOpen] = useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", null, items.map((it, i) => {
    const isO = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(isO ? -1 : i),
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '20px 4px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-display)',
        fontSize: '1.3rem',
        fontWeight: 600,
        color: isO ? 'var(--gold-300)' : 'var(--text-1)',
        textAlign: 'left'
      }
    }, /*#__PURE__*/React.createElement("span", null, it.q), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 'none',
        fontSize: '1.4rem',
        color: 'var(--gold-400)',
        transform: isO ? 'rotate(45deg)' : 'none',
        transition: 'transform var(--dur-base) var(--ease-out)',
        lineHeight: 1
      }
    }, "+")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateRows: isO ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--dur-base) var(--ease-out)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9375rem',
        lineHeight: 1.65,
        color: 'var(--text-2)',
        margin: 0,
        padding: '0 4px 22px'
      }
    }, it.a))));
  }));
}

/* ---------------------------------------------------------------- ProductTile */
function ProductTile({
  p,
  onOpen,
  onAdd
}) {
  const [h, setH] = useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    onClick: () => onOpen(p),
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-card)',
      border: `1px solid ${h ? 'var(--border-gold-strong)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      cursor: 'pointer',
      transform: h ? 'var(--lift)' : 'none',
      boxShadow: h ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      transition: 'all var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '1/1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '22px',
      background: 'radial-gradient(62% 56% at 50% 40%,color-mix(in srgb,var(--gold-400) 20%,transparent),transparent 70%),var(--ink-850)'
    }
  }, p.badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 14,
      left: 14,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: p.badge.variant
  }, p.badge.label)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 14,
      right: 14,
      zIndex: 2,
      fontFamily: 'var(--font-sans)',
      fontSize: '0.625rem',
      fontWeight: 600,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-3)',
      background: 'color-mix(in srgb,var(--ink-950) 55%,transparent)',
      padding: '5px 9px',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--border-subtle)'
    }
  }, p.gender), /*#__PURE__*/React.createElement("img", {
    src: `../../assets/products/${p.img}`,
    alt: p.name,
    style: {
      maxHeight: '100%',
      maxWidth: '78%',
      objectFit: 'contain',
      filter: 'drop-shadow(var(--shadow-product))',
      transform: h ? 'scale(1.04)' : 'scale(1)',
      transition: 'transform var(--dur-slow) var(--ease-out)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '9px',
      padding: '18px 18px 20px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.6875rem',
      fontWeight: 600,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-gold)'
    }
  }, p.brand), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.1,
      color: 'var(--text-1)',
      margin: 0
    }
  }, p.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '0.8125rem',
      color: 'var(--text-3)'
    }
  }, "Inspira\xE7\xE3o: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-2)'
    }
  }, p.inspiration)), /*#__PURE__*/React.createElement(Rating, {
    value: p.rating,
    count: p.reviews,
    size: 14
  }), /*#__PURE__*/React.createElement(Price, {
    p: p,
    size: "sm"
  }), /*#__PURE__*/React.createElement(Btn, {
    variant: "primary",
    size: "sm",
    full: true,
    style: {
      marginTop: '6px'
    },
    onClick: e => {
      e.stopPropagation();
      onAdd(p);
    }
  }, "Adicionar \xE0 sacola")));
}
Object.assign(window, {
  Icon,
  Btn,
  Badge,
  Tag,
  Rating,
  Price,
  SectionHeader,
  TrustBadge,
  QtyStepper,
  Accordion,
  ProductTile
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/ui.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.PriceTag = __ds_scope.PriceTag;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.QtyStepper = __ds_scope.QtyStepper;

__ds_ns.Rating = __ds_scope.Rating;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.TrustBadge = __ds_scope.TrustBadge;

})();
