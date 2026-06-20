/* @ds-bundle: {"format":3,"namespace":"SoltereDesignSystem_b28dad","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"SpecRow","sourcePath":"components/core/SpecRow.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"515043015797","components/core/Button.jsx":"f820421ab177","components/core/Card.jsx":"6ef7863ca95f","components/core/Eyebrow.jsx":"befafb97bf6d","components/core/SpecRow.jsx":"543ea3659512","components/forms/Input.jsx":"8a8e011a0cc6","ui_kits/marketing-site/Hero.jsx":"f1c2c2ea05a7","ui_kits/marketing-site/MaterialBand.jsx":"eb63e92fbbb9","ui_kits/marketing-site/ReserveBand.jsx":"2829e3760c16","ui_kits/marketing-site/SiteFooter.jsx":"563106811c4a","ui_kits/marketing-site/SiteHeader.jsx":"7490187f2324","ui_kits/marketing-site/SpecSection.jsx":"558d569bb4ee"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SoltereDesignSystem_b28dad = window.SoltereDesignSystem_b28dad || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Soltere Badge — small mono status/label chip.
 * Variants: metal (default hairline), ember (warm spark), solid (light), muted.
 */
function Badge({
  children,
  variant = 'metal',
  style,
  ...rest
}) {
  const variants = {
    metal: {
      background: 'transparent',
      color: 'var(--silver)',
      border: '1px solid var(--border-metal)'
    },
    ember: {
      background: 'rgba(213,97,60,0.12)',
      color: 'var(--ember-soft)',
      border: '1px solid rgba(213,97,60,0.45)'
    },
    solid: {
      background: 'var(--light)',
      color: 'var(--graphite)',
      border: '1px solid var(--light)'
    },
    muted: {
      background: 'var(--surface-raised)',
      color: 'var(--text-muted)',
      border: '1px solid var(--line)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-1)',
      fontFamily: 'var(--font-label)',
      fontSize: 'var(--label-sm)',
      letterSpacing: 'var(--tracking-label-sm)',
      textTransform: 'uppercase',
      padding: '4px 10px',
      borderRadius: 'var(--radius-sm)',
      lineHeight: 1,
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
 * Soltere Button — calm, precise, surgical.
 * Variants: primary (silver/metal), ember (the rare warm spark CTA),
 * secondary (outlined hairline), ghost (text only).
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '8px 16px',
      font: 'var(--text-sm)'
    },
    md: {
      padding: '12px 24px',
      font: 'var(--text-sm)'
    },
    lg: {
      padding: '16px 32px',
      font: 'var(--text-md)'
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-2)',
    fontFamily: 'var(--font-label)',
    fontSize: s.font,
    fontWeight: 400,
    letterSpacing: 'var(--tracking-label)',
    textTransform: 'uppercase',
    padding: s.padding,
    borderRadius: 'var(--radius-md)',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'background var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)',
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      background: 'var(--light)',
      color: 'var(--graphite)',
      borderColor: 'var(--light)'
    },
    ember: {
      background: 'transparent',
      color: 'var(--ember-soft)',
      borderColor: 'rgba(213,97,60,0.55)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-metal)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)',
      borderColor: 'transparent'
    }
  };
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const hoverStyle = !disabled && hover ? {
    primary: {
      background: '#FFFFFF'
    },
    ember: {
      borderColor: 'var(--ember)',
      color: 'var(--ember)',
      background: 'rgba(213,97,60,0.08)'
    },
    secondary: {
      borderColor: 'var(--silver)',
      color: 'var(--light)'
    },
    ghost: {
      color: 'var(--light)'
    }
  }[variant] : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      ...base,
      ...variants[variant],
      ...hoverStyle,
      transform: press && !disabled ? 'translateY(1px)' : 'none',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Soltere Card — raised surface panel. Hairline border, quiet deep shadow,
 * surgical 8px radius. Optional hover lift.
 */
function Card({
  children,
  hover = false,
  padding = 'var(--space-6)',
  style,
  ...rest
}) {
  const [over, setOver] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => hover && setOver(true),
    onMouseLeave: () => hover && setOver(false),
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-lg)',
      padding,
      boxShadow: over ? 'var(--shadow-lg)' : 'var(--shadow-md)',
      transform: over ? 'translateY(-2px)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-standard)',
      ...(over ? {
        borderColor: 'var(--border-metal)'
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Soltere Eyebrow — the signature mono, letterspaced, uppercase label.
 * Used above headlines, as section kickers, and on spec callouts.
 */
function Eyebrow({
  children,
  color,
  as = 'div',
  style,
  ...rest
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 'var(--label-md)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: color || 'var(--text-muted)',
      margin: 0,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/SpecRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Soltere SpecRow — a labelled spec line: mono label left, value right,
 * hairline rule between rows. The core device of the product spec table.
 */
function SpecRow({
  label,
  value,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      padding: 'var(--space-3) 0',
      borderBottom: '1px solid var(--border-hairline)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 'var(--label-sm)',
      letterSpacing: 'var(--tracking-label-sm)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      flexShrink: 0
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-primary)',
      textAlign: 'right'
    }
  }, value));
}
Object.assign(__ds_scope, { SpecRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SpecRow.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Soltere Input — quiet field on graphite. Hairline border, mono label,
 * silver focus ring. Optional eyebrow-style label above.
 */
function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      width: '100%'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 'var(--label-sm)',
      letterSpacing: 'var(--tracking-label-sm)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-md)',
      color: 'var(--text-primary)',
      background: 'var(--bg-deep)',
      border: `1px solid ${focus ? 'var(--silver)' : 'var(--border-hairline)'}`,
      borderRadius: 'var(--radius-md)',
      padding: '12px 14px',
      outline: 'none',
      boxShadow: focus ? '0 0 0 3px rgba(154,163,176,0.18)' : 'none',
      opacity: disabled ? 0.45 : 1,
      transition: 'border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)',
      ...style
    }
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Hero.jsx
try { (() => {
/**
 * Hero — full-bleed graphite, serif headline, mono eyebrow, ember CTA.
 * The watch render is a labelled placeholder (drop a real product photo here).
 */
function Hero({
  onReserve
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      minHeight: 620,
      display: 'grid',
      gridTemplateColumns: '1.05fr 0.95fr',
      alignItems: 'center',
      gap: 48,
      padding: '88px 48px 96px',
      background: 'radial-gradient(120% 90% at 78% 28%, #20222B 0%, #14151A 56%, #0D0E12 100%)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--ember-soft)'
    }
  }, "Soltere Visto \xB7 First release"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 76,
      lineHeight: 1.02,
      letterSpacing: '-0.01em',
      color: 'var(--light)',
      margin: '18px 0 0'
    }
  }, "A piece of space,", /*#__PURE__*/React.createElement("br", null), "worn today."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--ink-2)',
      maxWidth: 480,
      margin: '22px 0 0'
    }
  }, "The Widmanst\xE4tten lattice forms only as a meteorite cools over millions of years in space. Every dial is a geometric fingerprint that cannot be made on Earth."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 34
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onReserve,
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 13,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      padding: '16px 30px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--ember)',
      background: 'var(--ember)',
      color: 'var(--text-on-ember)',
      cursor: 'pointer'
    }
  }, "Reserve yours"), /*#__PURE__*/React.createElement("button", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 13,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      padding: '16px 30px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-metal)',
      background: 'transparent',
      color: 'var(--light)',
      cursor: 'pointer'
    }
  }, "View specs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      marginTop: 44
    }
  }, [['42mm', 'Steel case'], ['Sapphire', 'AR crystal'], ['2 yr', 'Warranty']].map(([a, b]) => /*#__PURE__*/React.createElement("div", {
    key: b
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 30,
      color: 'var(--light)',
      lineHeight: 1
    }
  }, a), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 10,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, b))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(DialPlaceholder, null)));
}

/** Decorative stand-in for the watch render. Replace with a real product photo. */
function DialPlaceholder() {
  return /*#__PURE__*/React.createElement("div", {
    title: "Replace with product photo",
    style: {
      width: 360,
      height: 360,
      borderRadius: '50%',
      position: 'relative',
      background: 'repeating-conic-gradient(from 0deg, #2A2D38 0deg 6deg, #20222B 6deg 12deg)',
      boxShadow: 'var(--shadow-lg), inset 0 0 0 10px #14151A, inset 0 0 0 12px #353947',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 26,
      borderRadius: '50%',
      background: 'radial-gradient(60% 60% at 38% 32%, rgba(154,163,176,0.22), rgba(20,21,26,0.9) 70%)',
      border: '1px solid var(--line)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 10,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'var(--text-faint)'
    }
  }, "Product photo"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      color: 'var(--ink-3)',
      marginTop: 4
    }
  }, "meteorite dial")));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/MaterialBand.jsx
try { (() => {
/** Material story band — serif quote + supporting copy on a deep well. */
function MaterialBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 48px',
      background: 'var(--bg-deep)',
      borderTop: '1px solid var(--border-hairline)',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 980,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "The material"), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 52,
      lineHeight: 1.12,
      color: 'var(--light)',
      margin: '20px 0 0',
      letterSpacing: '-0.01em'
    }
  }, "Forged over millions of years. Finished to outlast us. Worn today."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 40,
      marginTop: 56
    }
  }, [['01', 'Cosmic origin', 'The lattice only forms in the slow cooling of an iron-nickel meteorite drifting through deep space.'], ['02', 'Surgical craft', 'Cut and finished to surgical-grade tolerances, then set behind anti-reflective sapphire.'], ['03', 'Built to outlast', '316L stainless steel and a serviceable Miyota movement — a watch made to be handed down.']].map(([n, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: n
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 11,
      letterSpacing: '0.2em',
      color: 'var(--silver-dim)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 17,
      fontWeight: 600,
      color: 'var(--light)',
      marginTop: 14
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      lineHeight: 1.6,
      color: 'var(--ink-3)',
      marginTop: 10
    }
  }, d))))));
}
window.MaterialBand = MaterialBand;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/MaterialBand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/ReserveBand.jsx
try { (() => {
/** Reserve / waitlist band with a working (fake) email capture + confirmation. */
function ReserveBand() {
  const {
    Input,
    Button
  } = window.SoltereDesignSystem_b28dad;
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    id: "reserve",
    style: {
      padding: '96px 48px',
      background: 'var(--bg-deep)',
      borderTop: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 620,
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--ember-soft)'
    }
  }, "Limited first release"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 52,
      lineHeight: 1.04,
      color: 'var(--light)',
      margin: '16px 0 14px'
    }
  }, "Reserve your Visto."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--ink-2)',
      margin: '0 auto 30px',
      maxWidth: 440
    }
  }, "Eight years from idea to object. Join the list for allocation, pricing, and launch \u2014 no spam, one email when it ships."), done ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 13,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--silver)',
      border: '1px solid var(--border-metal)',
      borderRadius: 'var(--radius-md)',
      padding: '18px 24px',
      display: 'inline-block'
    }
  }, "You're on the list \u2014 ", email) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      if (email.includes('@')) setDone(true);
    },
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-end',
      justifyContent: 'center',
      maxWidth: 460,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
    value: email,
    onChange: e => setEmail(e.target.value)
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "ember",
    type: "submit"
  }, "Join waitlist"))));
}
window.ReserveBand = ReserveBand;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/ReserveBand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/SiteFooter.jsx
try { (() => {
/** Site footer — logo, thin nav columns, the voice line, fine print. */
function SiteFooter() {
  const cols = [['Watch', ['Soltere Visto', 'The material', 'Specifications', 'Straps']], ['Company', ['Story', 'Mission', 'Press', 'Contact']], ['Support', ['Warranty', 'Servicing', 'Shipping', 'Returns']]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: '64px 48px 40px',
      background: 'var(--graphite)',
      borderTop: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/soltere-logo-white.png",
    alt: "Soltere",
    style: {
      height: 26,
      width: 'auto'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: 20,
      color: 'var(--ink-3)',
      margin: '16px 0 0'
    }
  }, "Dream beyond the stars.")), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 11,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: '16px 0 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--ink-2)',
      textDecoration: 'none'
    }
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '48px auto 0',
      paddingTop: 22,
      borderTop: '1px solid var(--border-hairline)',
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 10,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-faint)'
    }
  }, "\xA9 2026 Soltere \xB7 2018\u20132026"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 10,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--text-faint)'
    }
  }, "Not here to compete \u2014 here to elevate")));
}
window.SiteFooter = SiteFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/SiteHeader.jsx
try { (() => {
/** Soltere marketing-site header — logo lockup + thin nav + ember CTA. */
function SiteHeader({
  onReserve
}) {
  const links = ['The Watch', 'Material', 'Specs', 'Story'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 48px',
      borderBottom: '1px solid var(--border-hairline)',
      position: 'sticky',
      top: 0,
      background: 'rgba(20,21,26,0.72)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/soltere-logo-white.png",
    alt: "Soltere",
    style: {
      height: 22,
      width: 'auto'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 13,
      letterSpacing: '0.32em',
      textTransform: 'uppercase',
      color: 'var(--light)'
    }
  }, "Soltere")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 34
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 11,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      textDecoration: 'none',
      transition: 'color var(--dur-fast) var(--ease-standard)'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--light)',
    onMouseLeave: e => e.currentTarget.style.color = 'var(--text-muted)'
  }, l))), /*#__PURE__*/React.createElement("button", {
    onClick: onReserve,
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 11,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      padding: '10px 20px',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-metal)',
      background: 'transparent',
      color: 'var(--light)',
      cursor: 'pointer'
    }
  }, "Reserve"));
}
window.SiteHeader = SiteHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/SpecSection.jsx
try { (() => {
/** Spec section — serif lead + the SpecRow table inside a Card, with a what's-in-the-box list. */
function SpecSection() {
  const {
    Card,
    SpecRow,
    Badge
  } = window.SoltereDesignSystem_b28dad;
  const specs = [['Case', '42mm · 316L stainless steel'], ['Crystal', 'Sapphire, anti-reflective coating'], ['Dial', 'Meteorite Widmanstätten pattern'], ['Movement', 'Miyota OS20 quartz chronograph · 21 jewels'], ['Water resistance', '3 ATM'], ['Battery', 'Multi-year · serviceable anywhere'], ['Strap', 'Steel bracelet · leather add-on']];
  const box = ['Steel bracelet', 'Presentation box', '2-yr warranty', 'Sizing tool', 'Microfiber cloth', 'Certificate'];
  return /*#__PURE__*/React.createElement("section", {
    id: "specs",
    style: {
      padding: '96px 48px',
      background: 'var(--graphite)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "Technical"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 46,
      lineHeight: 1.06,
      color: 'var(--light)',
      margin: '16px 0 18px'
    }
  }, "Every claim, grounded by a spec."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--ink-2)',
      margin: 0,
      maxWidth: 380
    }
  }, "No hype stacks. The romance is real because the engineering is. In the box:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 22
    }
  }, box.map(b => /*#__PURE__*/React.createElement(Badge, {
    key: b,
    variant: "metal"
  }, b)))), /*#__PURE__*/React.createElement(Card, {
    padding: "var(--space-6)"
  }, specs.map(([l, v], i) => /*#__PURE__*/React.createElement(SpecRow, {
    key: l,
    label: l,
    value: v,
    style: i === specs.length - 1 ? {
      borderBottom: 'none'
    } : undefined
  })))));
}
window.SpecSection = SpecSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/SpecSection.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.SpecRow = __ds_scope.SpecRow;

__ds_ns.Input = __ds_scope.Input;

})();
