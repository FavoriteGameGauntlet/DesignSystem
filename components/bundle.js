/* @ds-bundle: {"format":4,"namespace":"FavoriteGameGauntletDesignSystem_3912aa","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"GameCard","sourcePath":"components/game/GameCard.jsx"},{"name":"HexTile","sourcePath":"components/game/HexTile.jsx"},{"name":"PlayerAvatar","sourcePath":"components/game/PlayerAvatar.jsx"},{"name":"StatTile","sourcePath":"components/game/StatTile.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"6a90f2cc2f7f","components/core/Button.jsx":"8e936be5372a","components/core/Card.jsx":"dc5a68587307","components/core/Icon.jsx":"3d8a487031e7","components/core/IconButton.jsx":"f4c988b578ea","components/core/Tag.jsx":"38f92de994a6","components/feedback/Dialog.jsx":"416e26af5453","components/feedback/ProgressBar.jsx":"fe66d3d2baa0","components/feedback/Toast.jsx":"610cf282515e","components/feedback/Tooltip.jsx":"e170a9cf8d61","components/forms/Checkbox.jsx":"a3607a98ad7d","components/forms/Input.jsx":"a040fa24777a","components/forms/Radio.jsx":"3a3f5e4a5d8d","components/forms/Select.jsx":"c50d5c3665d2","components/forms/Switch.jsx":"955c1ad42d43","components/game/GameCard.jsx":"5280570710af","components/game/HexTile.jsx":"ca5dec5a3176","components/game/PlayerAvatar.jsx":"9d5a00d2ab24","components/game/StatTile.jsx":"bc9717c1464d","components/navigation/Tabs.jsx":"f8b9110474c0","ui_kits/event-app/GamesScreen.jsx":"ec57cf4f06d8","ui_kits/event-app/LeaderboardScreen.jsx":"d140c4d403fc","ui_kits/event-app/MapScreen.jsx":"3d4e46a54ec4","ui_kits/event-app/Shell.jsx":"ac6ff1dfa33f","ui_kits/event-app/data.jsx":"3f6048628cae"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FavoriteGameGauntletDesignSystem_3912aa = window.FavoriteGameGauntletDesignSystem_3912aa || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: ['var(--surface-sunken)', 'var(--text-muted)'],
  accent: ['var(--accent)', 'var(--text-on-accent)'],
  navy: ['var(--surface-contrast)', 'var(--text-on-contrast)'],
  success: ['var(--success-soft)', 'var(--success-text)'],
  danger: ['var(--danger-soft)', 'var(--danger-text)'],
  info: ['var(--info-soft)', 'var(--info-text)']
};
function Badge({
  tone = 'neutral',
  dot,
  children,
  style,
  ...rest
}) {
  const [bg, fg] = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 22,
      padding: '0 8px',
      borderRadius: 'var(--radius-xs)',
      background: bg,
      color: fg,
      font: '700 11px/1 var(--font-display)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      ...style
    }
  }), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 99,
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  padding = 20,
  interactive,
  accent,
  elevated,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const lift = interactive && hover;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-subtle)',
      padding,
      boxShadow: lift ? 'var(--shadow-2)' : elevated ? 'var(--shadow-2)' : 'var(--shadow-1)',
      transform: lift ? 'translateY(-2px)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
      cursor: interactive ? 'pointer' : undefined,
      overflow: 'hidden',
      ...style
    }
  }), accent && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      left: 20,
      width: 40,
      height: 4,
      borderRadius: '0 0 3px 3px',
      background: accent === true ? 'var(--accent)' : accent
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const GLYPHS = {
  "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>",
  "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>",
  "trophy": "<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/>",
  "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"/>",
  "hexagon": "<path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"/>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>",
  "flag": "<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\"/><line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\"/>",
  "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
  "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>",
  "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
  "check": "<path d=\"M20 6 9 17l-5-5\"/>",
  "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
  "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>",
  "arrow-right": "<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>"
};
const CDN = 'https://unpkg.com/lucide-static@0.460.0/icons/';
function maskUrl(name) {
  const g = GLYPHS[name];
  if (!g) return CDN + name + '.svg';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + g + '</svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style,
  ...rest
}) {
  const m = 'url("' + maskUrl(name) + '") center/contain no-repeat';
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMask: m,
      mask: m,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    h: 32,
    px: 12,
    fs: 13,
    ic: 16
  },
  md: {
    h: 40,
    px: 16,
    fs: 14,
    ic: 18
  },
  lg: {
    h: 52,
    px: 22,
    fs: 16,
    ic: 20
  }
};
const VARIANTS = {
  primary: {
    bg: 'var(--accent)',
    hover: 'var(--accent-hover)',
    press: 'var(--accent-press)',
    fg: 'var(--text-on-accent)',
    bd: 'transparent'
  },
  secondary: {
    bg: 'var(--surface-contrast)',
    hover: 'var(--surface-contrast-hover)',
    press: 'var(--surface-contrast-press)',
    fg: 'var(--text-on-contrast)',
    bd: 'transparent'
  },
  outline: {
    bg: 'transparent',
    hover: 'var(--surface-sunken)',
    press: 'var(--border-default)',
    fg: 'var(--text-strong)',
    bd: 'var(--border-strong)'
  },
  ghost: {
    bg: 'transparent',
    hover: 'var(--surface-sunken)',
    press: 'var(--border-default)',
    fg: 'var(--text-strong)',
    bd: 'transparent'
  },
  danger: {
    bg: 'var(--danger)',
    hover: '#EF5D62',
    press: 'var(--red-700)',
    fg: '#fff',
    bd: 'transparent'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  fullWidth,
  disabled,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md,
    v = VARIANTS[variant] || VARIANTS.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled
  }, rest, {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: s.h,
      padding: '0 ' + s.px + 'px',
      width: fullWidth ? '100%' : undefined,
      font: '700 ' + s.fs + 'px/1 var(--font-display)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: v.fg,
      background: disabled ? v.bg : press ? v.press : hover ? v.hover : v.bg,
      border: 'var(--border-width-strong) solid ' + v.bd,
      borderRadius: 'var(--radius-sm)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transform: press && !disabled ? 'translateY(1px)' : 'none',
      transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
      whiteSpace: 'nowrap',
      ...style
    }
  }), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.ic
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.ic
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  label,
  disabled,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const d = {
    sm: 32,
    md: 40,
    lg: 48
  }[size] || 40;
  const filled = variant === 'primary',
    solid = variant === 'secondary';
  const bg = filled ? hover ? 'var(--accent-hover)' : 'var(--accent)' : solid ? hover ? 'var(--surface-contrast-hover)' : 'var(--surface-contrast)' : hover ? 'var(--surface-sunken)' : 'transparent';
  const fg = filled ? 'var(--text-on-accent)' : solid ? 'var(--text-on-contrast)' : 'var(--text-strong)';
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    disabled: disabled
  }, rest, {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-sm)',
      border: variant === 'outline' ? 'var(--border-width-strong) solid var(--border-strong)' : 'none',
      background: bg,
      color: fg,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'background var(--dur-fast) var(--ease-out)',
      padding: 0,
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(d * 0.48)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  selected,
  onRemove,
  onClick,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 30,
      padding: '0 12px',
      borderRadius: 'var(--radius-pill)',
      font: '500 13px/1 var(--font-body)',
      cursor: onClick ? 'pointer' : 'default',
      background: selected ? 'var(--surface-contrast)' : hover && onClick ? 'var(--surface-sunken)' : 'var(--surface-card)',
      color: selected ? 'var(--text-on-contrast)' : 'var(--text-body)',
      border: 'var(--border-width) solid ' + (selected ? 'var(--surface-contrast)' : 'var(--border-default)'),
      transition: 'background var(--dur-fast) var(--ease-out)',
      ...style
    }
  }), children, onRemove && /*#__PURE__*/React.createElement("span", {
    role: "button",
    "aria-label": "Remove",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      cursor: 'pointer',
      opacity: 0.6,
      fontSize: 15,
      lineHeight: 1
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open = true,
  title,
  children,
  actions,
  onClose,
  width = 480,
  inline,
  style
}) {
  if (!open) return null;
  const box = /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-3)',
      border: '1px solid var(--border-subtle)',
      overflow: 'hidden',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: '22px 22px 0 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      font: 'var(--type-h3)',
      color: 'var(--text-strong)'
    }
  }, title), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    size: "sm",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 24px 24px',
      font: 'var(--type-body)',
      color: 'var(--text-body)'
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10,
      padding: '16px 24px',
      background: 'var(--surface-sunken)'
    }
  }, actions));
  if (inline) return box;
  return /*#__PURE__*/React.createElement("div", {
    onClick: e => {
      if (e.target === e.currentTarget && onClose) onClose();
    },
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'var(--surface-overlay)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, box);
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function ProgressBar({
  value = 0,
  max = 100,
  color = 'var(--accent)',
  size = 'md',
  label,
  showValue,
  style
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  const h = {
    sm: 4,
    md: 8,
    lg: 12
  }[size] || 8;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...style
    }
  }, (label || showValue) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      font: '700 12px/1 var(--font-display)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, label), showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      letterSpacing: 0,
      color: 'var(--text-strong)'
    }
  }, Math.round(pct), "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: h,
      borderRadius: 99,
      background: 'var(--surface-sunken)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      borderRadius: 99,
      background: color,
      transition: 'width var(--dur-slow) var(--ease-out)'
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const T = {
  info: ['info', 'var(--info)'],
  success: ['check-circle-2', 'var(--success)'],
  danger: ['alert-triangle', 'var(--danger)'],
  capture: ['flag', 'var(--accent)']
};
function Toast({
  tone = 'info',
  title,
  children,
  onClose,
  style
}) {
  const [ic, c] = T[tone] || T.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      width: 360,
      maxWidth: '100%',
      padding: '14px 14px 14px 16px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-floating)',
      color: 'var(--text-on-floating)',
      border: '1px solid var(--border-floating)',
      boxShadow: 'var(--shadow-3)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ic,
    size: 20,
    color: c,
    style: {
      marginTop: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 14px/1.3 var(--font-display)',
      marginBottom: children ? 2 : 0
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-body-sm)',
      color: 'var(--text-on-floating-muted)'
    }
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    onClick: onClose,
    style: {
      background: 'none',
      border: 0,
      color: 'var(--navy-300)',
      cursor: 'pointer',
      padding: 2,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  content,
  placement = 'top',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const pos = placement === 'bottom' ? {
    top: '100%',
    marginTop: 8
  } : {
    bottom: '100%',
    marginBottom: 8
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }, children, open && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      ...pos,
      whiteSpace: 'nowrap',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-floating)',
      color: 'var(--text-on-floating)',
      border: '1px solid var(--border-floating)',
      font: '500 12px/1.3 var(--font-body)',
      boxShadow: 'var(--shadow-2)',
      zIndex: 50,
      pointerEvents: 'none'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  checked,
  onChange,
  label,
  disabled,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      font: 'var(--type-body)',
      color: 'var(--text-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: !!checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: 'none',
      borderRadius: 'var(--radius-xs)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: checked ? 'var(--accent)' : 'var(--surface-card)',
      border: 'var(--border-width-strong) solid ' + (checked ? 'var(--accent)' : 'var(--border-default)'),
      color: 'var(--fgg-navy)',
      transition: 'background var(--dur-fast) var(--ease-out)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14
  })), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Field({
  label,
  hint,
  error,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      font: 'var(--type-body-sm)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 12px/1 var(--font-display)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), children, (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-caption)',
      color: error ? 'var(--danger-text)' : 'var(--text-subtle)'
    }
  }, error || hint));
}
function Input({
  label,
  hint,
  error,
  icon,
  disabled,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement(Field, {
    label: label,
    hint: hint,
    error: error
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 44,
      padding: '0 14px',
      borderRadius: 'var(--radius-sm)',
      background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
      border: 'var(--border-width) solid ' + (error ? 'var(--danger)' : focus ? 'var(--border-strong)' : 'var(--border-default)'),
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      transition: 'box-shadow var(--dur-fast) var(--ease-out)',
      color: 'var(--text-muted)',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  }), /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled
  }, rest, {
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: 0,
      background: 'transparent',
      font: 'var(--type-body)',
      color: 'var(--text-strong)',
      boxShadow: 'none'
    }
  }))));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  checked,
  onChange,
  label,
  name,
  value,
  disabled,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      font: 'var(--type-body)',
      color: 'var(--text-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name,
    value: value,
    checked: !!checked,
    disabled: disabled,
    onChange: () => onChange && onChange(value),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      flex: 'none',
      borderRadius: 99,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--surface-card)',
      border: 'var(--border-width-strong) solid ' + (checked ? 'var(--border-strong)' : 'var(--border-default)')
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 99,
      background: 'var(--accent)'
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Field({
  label,
  hint,
  error,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      font: 'var(--type-body-sm)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 12px/1 var(--font-display)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label), children, (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-caption)',
      color: error ? 'var(--danger-text)' : 'var(--text-subtle)'
    }
  }, error || hint));
}
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement(Field, {
    label: label,
    hint: hint,
    error: error
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({}, rest, {
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      height: 44,
      padding: '0 40px 0 14px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-card)',
      color: 'var(--text-strong)',
      font: 'var(--type-body)',
      cursor: 'pointer',
      border: 'var(--border-width) solid ' + (error ? 'var(--danger)' : focus ? 'var(--border-strong)' : 'var(--border-default)'),
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      outline: 0,
      ...style
    }
  }), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => {
    const v = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v.value,
      value: v.value
    }, v.label);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    color: "var(--text-muted)",
    style: {
      position: 'absolute',
      right: 12,
      top: 13,
      pointerEvents: 'none'
    }
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  label,
  disabled,
  style
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      font: 'var(--type-body)',
      color: 'var(--text-body)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!checked,
    disabled: disabled,
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 40,
      height: 24,
      padding: 0,
      borderRadius: 99,
      border: 0,
      position: 'relative',
      cursor: 'inherit',
      background: checked ? 'var(--accent)' : 'var(--border-default)',
      transition: 'background var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 3,
      left: checked ? 19 : 3,
      width: 18,
      height: 18,
      borderRadius: 99,
      background: checked ? 'var(--fgg-navy)' : '#fff',
      boxShadow: 'var(--shadow-1)',
      transition: 'left var(--dur-base) var(--ease-snap)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/game/HexTile.jsx
try { (() => {
function HexTile({
  color,
  size = 56,
  label,
  selected,
  contested,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const fill = color || 'var(--territory-neutral)';
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      width: size,
      height: size * 1.1547,
      flex: 'none',
      cursor: onClick ? 'pointer' : 'default',
      transform: hover && onClick ? 'scale(1.06)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-snap)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      clipPath: 'var(--hex-clip)',
      background: selected ? 'var(--border-strong)' : 'transparent'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: selected ? 3 : 0,
      clipPath: 'var(--hex-clip)',
      background: fill,
      filter: hover && onClick ? 'brightness(1.08)' : 'none',
      backgroundImage: contested ? 'repeating-linear-gradient(135deg, rgba(27,23,64,.22) 0 4px, transparent 4px 9px)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: '800 ' + Math.round(size * 0.24) + 'px/1 var(--font-display)',
      color: 'var(--fgg-navy)'
    }
  }, label));
}
Object.assign(__ds_scope, { HexTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/HexTile.jsx", error: String((e && e.message) || e) }); }

// components/game/PlayerAvatar.jsx
try { (() => {
function PlayerAvatar({
  name = '',
  color = 'var(--player-1)',
  size = 40,
  src,
  ring,
  style
}) {
  const initials = name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return /*#__PURE__*/React.createElement("span", {
    title: name,
    style: {
      position: 'relative',
      display: 'inline-flex',
      flex: 'none',
      width: size,
      height: size * 1.1,
      ...style
    }
  }, ring && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: -3,
      clipPath: 'var(--hex-clip)',
      background: color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: ring ? 0 : 0,
      clipPath: 'var(--hex-clip)',
      background: ring ? 'var(--surface-card)' : color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: ring ? 3 : 0,
      clipPath: 'var(--hex-clip)',
      background: src ? 'center/cover url(' + src + ')' : color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      font: '800 ' + Math.round(size * 0.36) + 'px/1 var(--font-display)',
      color: 'var(--fgg-navy)'
    }
  }, !src && initials));
}
Object.assign(__ds_scope, { PlayerAvatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/PlayerAvatar.jsx", error: String((e && e.message) || e) }); }

// components/game/GameCard.jsx
try { (() => {
const STATUS = {
  backlog: ['neutral', 'В планах'],
  playing: ['accent', 'Играю'],
  done: ['success', 'Пройдено'],
  dropped: ['danger', 'Брошено']
};
function GameCard({
  title,
  platform,
  cover,
  status = 'playing',
  progress,
  hours,
  player,
  playerColor = 'var(--player-1)',
  reward,
  onClick,
  style
}) {
  const [tone, txt] = STATUS[status] || STATUS.playing;
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    padding: 0,
    interactive: !!onClick,
    onClick: onClick,
    style: {
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16/9',
      background: cover ? 'center/cover url(' + cover + ')' : 'repeating-linear-gradient(135deg, var(--navy-100) 0 10px, var(--navy-50) 10px 20px)',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, !cover && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-mono)',
      fontSize: 11,
      color: 'var(--text-subtle)'
    }
  }, "cover art"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 10,
      left: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: tone
  }, txt)), reward != null && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 10,
      right: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "navy"
  }, "+", reward, " \u0442\u0435\u0440."))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-h4)',
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-caption)',
      color: 'var(--text-muted)',
      marginTop: 2
    }
  }, [platform, hours != null && hours + ' ч'].filter(Boolean).join(' · '))), progress != null && /*#__PURE__*/React.createElement(__ds_scope.ProgressBar, {
    value: progress,
    size: "sm",
    color: playerColor
  }), player && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      font: 'var(--type-body-sm)',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PlayerAvatar, {
    name: player,
    color: playerColor,
    size: 22
  }), player)));
}
Object.assign(__ds_scope, { GameCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/GameCard.jsx", error: String((e && e.message) || e) }); }

// components/game/StatTile.jsx
try { (() => {
function StatTile({
  label,
  value,
  suffix,
  icon,
  delta,
  inverse,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      padding: 16,
      borderRadius: 'var(--radius-lg)',
      background: inverse ? 'var(--surface-contrast)' : 'var(--surface-card)',
      border: inverse ? 0 : '1px solid var(--border-subtle)',
      color: inverse ? 'var(--text-on-contrast)' : 'var(--text-strong)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      font: '700 11px/1 var(--font-display)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: inverse ? 'var(--navy-400)' : 'var(--text-muted)'
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }), label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-stat)'
    }
  }, value), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 16px/1 var(--font-display)',
      color: 'var(--accent)'
    }
  }, suffix), delta && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      font: '500 12px/1 var(--font-mono)',
      color: delta.startsWith('-') ? 'var(--danger-text)' : 'var(--success-text)'
    }
  }, delta)));
}
Object.assign(__ds_scope, { StatTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/game/StatTile.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  onChange,
  variant = 'underline',
  style
}) {
  const pill = variant === 'pill';
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: pill ? 4 : 24,
      padding: pill ? 4 : 0,
      background: pill ? 'var(--surface-sunken)' : 'transparent',
      borderRadius: pill ? 'var(--radius-md)' : 0,
      borderBottom: pill ? 0 : '1px solid var(--border-subtle)',
      ...style
    }
  }, items.map(it => {
    const t = typeof it === 'string' ? {
      value: it,
      label: it
    } : it;
    const on = t.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(t.value),
      style: {
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: 0,
        cursor: 'pointer',
        background: pill ? on ? 'var(--surface-card)' : 'transparent' : 'transparent',
        boxShadow: pill && on ? 'var(--shadow-1)' : 'none',
        height: pill ? 34 : 44,
        padding: pill ? '0 14px' : 0,
        borderRadius: pill ? 'var(--radius-sm)' : 0,
        font: '700 13px/1 var(--font-display)',
        letterSpacing: 'var(--tracking-label)',
        textTransform: 'uppercase',
        color: on ? 'var(--text-strong)' : 'var(--text-muted)'
      }
    }, t.label, t.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        letterSpacing: 0,
        fontWeight: 500,
        color: 'var(--text-subtle)'
      }
    }, t.count), !pill && on && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 3,
        borderRadius: 2,
        background: 'var(--accent)'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/event-app/GamesScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    GameCard,
    Tabs,
    Button,
    Dialog,
    Input,
    Select,
    Checkbox,
    Tag,
    ProgressBar
  } = window.FavoriteGameGauntletDesignSystem_3912aa;
  function GamesScreen({
    games,
    setGames,
    onToast
  }) {
    const [tab, setTab] = React.useState('all');
    const [add, setAdd] = React.useState(false);
    const [open, setOpen] = React.useState(null);
    const [title, setTitle] = React.useState('');
    const cnt = s => games.filter(g => g.status === s).length;
    const list = tab === 'all' ? games : games.filter(g => g.status === tab);
    const g = games.find(x => x.id === open);
    const finish = () => {
      setGames(games.map(x => x.id === open ? {
        ...x,
        status: 'done',
        progress: 100
      } : x));
      onToast(g.title, true);
      setOpen(null);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        flex: 1,
        overflow: 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: '1 1 360px',
        minWidth: 0,
        overflowX: 'auto',
        overflowY: 'hidden',
        paddingBottom: 2
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      value: tab,
      onChange: setTab,
      items: [{
        value: 'all',
        label: 'Все',
        count: games.length
      }, {
        value: 'playing',
        label: 'Играю',
        count: cnt('playing')
      }, {
        value: 'done',
        label: 'Пройдено',
        count: cnt('done')
      }, {
        value: 'backlog',
        label: 'В планах',
        count: cnt('backlog')
      }]
    })), /*#__PURE__*/React.createElement(Button, {
      icon: "plus",
      onClick: () => setAdd(true),
      style: {
        marginBottom: 6
      }
    }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0438\u0433\u0440\u0443")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))',
        gap: 16
      }
    }, list.map(x => /*#__PURE__*/React.createElement(GameCard, _extends({
      key: x.id
    }, x, {
      player: undefined,
      playerColor: "var(--player-1)",
      onClick: () => setOpen(x.id)
    })))), add && /*#__PURE__*/React.createElement(Dialog, {
      title: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0438\u0433\u0440\u0443",
      onClose: () => setAdd(false),
      actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        onClick: () => setAdd(false)
      }, "\u041E\u0442\u043C\u0435\u043D\u0430"), /*#__PURE__*/React.createElement(Button, {
        disabled: !title,
        onClick: () => {
          setGames([...games, {
            id: Date.now(),
            title,
            platform: 'PC',
            status: 'backlog',
            progress: 0,
            hours: 0,
            reward: 3
          }]);
          setAdd(false);
          setTitle('');
        }
      }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
      icon: "search",
      placeholder: "Outer Wilds, Celeste\u2026",
      value: title,
      onChange: e => setTitle(e.target.value)
    }), /*#__PURE__*/React.createElement(Select, {
      label: "\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430",
      options: ['PC', 'PS5', 'Switch', 'Xbox', 'Steam Deck']
    }), /*#__PURE__*/React.createElement(Checkbox, {
      checked: true,
      label: "\u0414\u0430\u0432\u043D\u043E \u0445\u043E\u0442\u0435\u043B(\u0430) \u043F\u0440\u043E\u0439\u0442\u0438"
    }))), g && /*#__PURE__*/React.createElement(Dialog, {
      title: g.title,
      onClose: () => setOpen(null),
      actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "outline",
        onClick: () => setOpen(null)
      }, "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"), g.status !== 'done' && /*#__PURE__*/React.createElement(Button, {
        icon: "trophy",
        onClick: finish
      }, "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E!"))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Tag, null, g.platform), /*#__PURE__*/React.createElement(Tag, null, g.hours, " \u0447"), /*#__PURE__*/React.createElement(Tag, null, "+", g.reward, " \u0442\u0435\u0440\u0440\u0438\u0442\u043E\u0440\u0438\u0438")), /*#__PURE__*/React.createElement(ProgressBar, {
      value: g.progress,
      label: "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441",
      showValue: true
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-body-sm)',
        color: 'var(--text-muted)'
      }
    }, "\u041A\u043E\u0433\u0434\u0430 \u043E\u0442\u043C\u0435\u0442\u0438\u0448\u044C \u0438\u0433\u0440\u0443 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u043E\u0439, \u043F\u043E\u043B\u0443\u0447\u0438\u0448\u044C ", g.reward, " \u043E\u0447\u043A\u0430 \u0437\u0430\u0445\u0432\u0430\u0442\u0430 \u0434\u043B\u044F \u043A\u0430\u0440\u0442\u044B."))));
  }
  Object.assign(window, {
    GamesScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/event-app/GamesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/event-app/LeaderboardScreen.jsx
try { (() => {
(() => {
  const {
    Card,
    PlayerAvatar,
    ProgressBar,
    Badge,
    Tabs
  } = window.FavoriteGameGauntletDesignSystem_3912aa;
  function LeaderboardScreen({
    own
  }) {
    const [by, setBy] = React.useState('terr');
    const rows = PLAYERS.map((p, i) => ({
      ...p,
      terr: own.filter(o => o === i).length
    })).sort((a, b) => b[by] - a[by]);
    const max = Math.max(...rows.map(r => r[by]));
    const unit = {
      terr: 'тер.',
      done: 'игр',
      hours: 'ч'
    }[by];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        flex: 1,
        overflow: 'auto'
      }
    }, /*#__PURE__*/React.createElement(Tabs, {
      variant: "pill",
      value: by,
      onChange: setBy,
      style: {
        alignSelf: 'flex-start'
      },
      items: [{
        value: 'terr',
        label: 'Территории'
      }, {
        value: 'done',
        label: 'Пройдено'
      }, {
        value: 'hours',
        label: 'Часы'
      }]
    }), /*#__PURE__*/React.createElement(Card, {
      padding: 0,
      style: {
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        overflowX: 'auto'
      }
    }, rows.map((p, i) => /*#__PURE__*/React.createElement("div", {
      key: p.id,
      style: {
        display: 'grid',
        gridTemplateColumns: '32px 44px minmax(100px,1fr) minmax(80px,2fr) 80px',
        minWidth: 480,
        alignItems: 'center',
        gap: 16,
        padding: '16px 20px',
        borderTop: i ? '1px solid var(--border-subtle)' : 0,
        background: p.id === 'masha' ? 'var(--accent-soft)' : 'transparent'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        font: '800 24px/1 var(--font-display)',
        color: i === 0 ? 'var(--accent)' : 'var(--text-subtle)'
      }
    }, i + 1), /*#__PURE__*/React.createElement(PlayerAvatar, {
      name: p.name,
      color: p.color,
      size: 40
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-h4)',
        color: 'var(--text-strong)'
      }
    }, p.name), p.id === 'masha' && /*#__PURE__*/React.createElement(Badge, {
      tone: "accent"
    }, "\u042D\u0442\u043E \u0442\u044B")), /*#__PURE__*/React.createElement(ProgressBar, {
      value: p[by],
      max: max,
      color: p.color
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        font: '800 20px/1 var(--font-display)',
        color: 'var(--text-strong)',
        textAlign: 'right'
      }
    }, p[by], " ", /*#__PURE__*/React.createElement("span", {
      style: {
        font: '500 12px var(--font-body)',
        color: 'var(--text-muted)'
      }
    }, unit)))))));
  }
  Object.assign(window, {
    LeaderboardScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/event-app/LeaderboardScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/event-app/MapScreen.jsx
try { (() => {
(() => {
  const {
    HexTile,
    Card,
    PlayerAvatar,
    Tooltip,
    Badge,
    Button,
    StatTile,
    Tabs
  } = window.FavoriteGameGauntletDesignSystem_3912aa;
  function HexMap({
    own,
    selected,
    onSelect,
    size = 44
  }) {
    const h = size * 1.1547;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        width: MAP_W * (size + 4) + size / 2,
        height: (MAP_H - 1) * (h * 0.75 + 3) + h
      }
    }, own.map((o, i) => {
      const x = i % MAP_W,
        y = Math.floor(i / MAP_W);
      const p = PLAYERS[o];
      return /*#__PURE__*/React.createElement(HexTile, {
        key: i,
        size: size,
        color: p && p.color,
        selected: selected === i,
        contested: i === 25 || i === 47,
        onClick: () => onSelect(i),
        style: {
          position: 'absolute',
          left: x * (size + 4) + (y % 2 ? (size + 4) / 2 : 0),
          top: y * (h * 0.75 + 3)
        }
      });
    }));
  }
  function MapScreen({
    own,
    setOwn,
    onToast
  }) {
    const [sel, setSel] = React.useState(26);
    const owner = PLAYERS[own[sel]];
    const region = REGION_NAMES[sel % REGION_NAMES.length];
    const capture = () => {
      const n = own.slice();
      n[sel] = 0;
      setOwn(n);
      onToast(region);
    };
    const ranked = PLAYERS.map((p, i) => ({
      ...p,
      terr: own.filter(o => o === i).length
    })).sort((a, b) => b.terr - a.terr);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 24,
        padding: 28,
        flex: 1,
        minHeight: 0,
        overflow: 'auto',
        alignItems: 'flex-start'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: '1 1 480px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(StatTile, {
      label: "\u041C\u043E\u0438 \u0442\u0435\u0440\u0440\u0438\u0442\u043E\u0440\u0438\u0438",
      value: own.filter(o => o === 0).length,
      suffix: '/' + own.length,
      icon: "hexagon",
      delta: "+3"
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0438\u0433\u0440",
      value: "4",
      icon: "trophy"
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "\u041D\u0430\u0438\u0433\u0440\u0430\u043D\u043E",
      value: "61",
      suffix: "\u0447",
      icon: "clock"
    })), /*#__PURE__*/React.createElement(Card, {
      padding: 24,
      style: {
        display: 'flex',
        justifyContent: 'safe center',
        overflow: 'auto',
        background: 'var(--surface-sunken)'
      }
    }, /*#__PURE__*/React.createElement(HexMap, {
      own: own,
      selected: sel,
      onSelect: setSel
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: '1 0 280px',
        maxWidth: 340,
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Card, {
      accent: owner ? owner.color : 'var(--territory-neutral)',
      padding: 20
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-label)',
        letterSpacing: 'var(--tracking-label)',
        color: 'var(--text-muted)',
        marginBottom: 8
      }
    }, "\u0422\u0415\u0420\u0420\u0418\u0422\u041E\u0420\u0418\u042F #", sel + 1), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-h3)',
        color: 'var(--text-strong)',
        marginBottom: 12
      }
    }, region), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 16,
        font: 'var(--type-body-sm)',
        color: 'var(--text-body)'
      }
    }, owner ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PlayerAvatar, {
      name: owner.name,
      color: owner.color,
      size: 28
    }), " \u0412\u043B\u0430\u0434\u0435\u0435\u0442 ", owner.name) : /*#__PURE__*/React.createElement(Badge, null, "\u041D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F")), /*#__PURE__*/React.createElement(Button, {
      fullWidth: true,
      icon: "flag",
      disabled: own[sel] === 0,
      onClick: capture
    }, own[sel] === 0 ? 'Твоя территория' : 'Захватить'), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-subtle)',
        marginTop: 8,
        textAlign: 'center'
      }
    }, "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043E\u0447\u043A\u043E\u0432 \u0437\u0430\u0445\u0432\u0430\u0442\u0430: 2")), /*#__PURE__*/React.createElement(Card, {
      padding: 20
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-label)',
        letterSpacing: 'var(--tracking-label)',
        color: 'var(--text-muted)',
        marginBottom: 14
      }
    }, "\u0420\u0410\u0421\u0421\u0422\u0410\u041D\u041E\u0412\u041A\u0410 \u0421\u0418\u041B"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }
    }, ranked.map((p, i) => /*#__PURE__*/React.createElement("div", {
      key: p.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 14,
        font: '500 12px var(--font-mono)',
        color: 'var(--text-subtle)'
      }
    }, i + 1), /*#__PURE__*/React.createElement(PlayerAvatar, {
      name: p.name,
      color: p.color,
      size: 26
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        font: 'var(--type-body-sm)',
        color: 'var(--text-strong)'
      }
    }, p.name), /*#__PURE__*/React.createElement("span", {
      style: {
        font: '800 16px/1 var(--font-display)',
        color: 'var(--text-strong)'
      }
    }, p.terr))))), /*#__PURE__*/React.createElement(Card, {
      padding: 20
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-label)',
        letterSpacing: 'var(--tracking-label)',
        color: 'var(--text-muted)',
        marginBottom: 14
      }
    }, "\u041B\u0415\u041D\u0422\u0410"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, FEED.map((f, i) => {
      const p = PLAYERS.find(x => x.id === f.who);
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          display: 'flex',
          gap: 10,
          font: 'var(--type-body-sm)',
          color: 'var(--text-body)'
        }
      }, /*#__PURE__*/React.createElement(PlayerAvatar, {
        name: p.name,
        color: p.color,
        size: 22
      }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
        style: {
          color: 'var(--text-strong)',
          fontWeight: 600
        }
      }, p.name), " ", f.text, /*#__PURE__*/React.createElement("div", {
        style: {
          font: 'var(--type-caption)',
          color: 'var(--text-subtle)'
        }
      }, f.t)));
    })))));
  }
  Object.assign(window, {
    MapScreen,
    HexMap
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/event-app/MapScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/event-app/Shell.jsx
try { (() => {
(() => {
  const {
    Icon,
    PlayerAvatar,
    Badge,
    IconButton
  } = window.FavoriteGameGauntletDesignSystem_3912aa;
  function Sidebar({
    screen,
    onNav
  }) {
    const items = [['map', 'map', 'Карта'], ['games', 'gamepad-2', 'Мои игры'], ['board', 'trophy', 'Рейтинг']];
    return /*#__PURE__*/React.createElement("aside", {
      style: {
        width: 'var(--sidebar-w)',
        flex: 'none',
        background: 'var(--navy-950)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 14px',
        gap: 24,
        borderRight: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo/fgg-horizontal-on-dark.svg",
      alt: "Favorite Game Gauntlet",
      style: {
        width: 176,
        marginLeft: 4
      }
    }), /*#__PURE__*/React.createElement("nav", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, items.map(([k, ic, l]) => {
      const on = screen === k;
      return /*#__PURE__*/React.createElement("button", {
        key: k,
        onClick: () => onNav(k),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          height: 42,
          padding: '0 12px',
          border: 0,
          borderRadius: 'var(--radius-sm)',
          cursor: 'pointer',
          position: 'relative',
          background: on ? 'var(--navy-800)' : 'transparent',
          color: on ? 'var(--text-strong)' : 'var(--text-muted)',
          font: '700 13px/1 var(--font-display)',
          letterSpacing: 'var(--tracking-label)',
          textTransform: 'uppercase'
        }
      }, on && /*#__PURE__*/React.createElement("span", {
        style: {
          position: 'absolute',
          left: 0,
          top: 11,
          bottom: 11,
          width: 3,
          borderRadius: 2,
          background: 'var(--accent)'
        }
      }), /*#__PURE__*/React.createElement(Icon, {
        name: ic,
        size: 18,
        color: on ? 'var(--accent)' : 'currentColor'
      }), l);
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'auto',
        padding: 14,
        borderRadius: 'var(--radius-md)',
        background: 'var(--navy-800)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-label)',
        letterSpacing: 'var(--tracking-label)',
        color: 'var(--text-muted)'
      }
    }, "\u0421\u0415\u0417\u041E\u041D \xB7 \u041E\u041A\u0422\u042F\u0411\u0420\u042C"), /*#__PURE__*/React.createElement("div", {
      style: {
        font: '800 20px/1 var(--font-display)',
        color: 'var(--text-strong)'
      }
    }, "\u041D\u0435\u0434\u0435\u043B\u044F 2 ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-subtle)'
      }
    }, "/ 4")), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 99,
        background: 'var(--navy-950)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '43%',
        height: '100%',
        borderRadius: 99,
        background: 'var(--accent)'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-caption)',
        color: 'var(--text-muted)'
      }
    }, "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C 17 \u0434\u043D\u0435\u0439")));
  }
  function Topbar({
    title,
    sub,
    right
  }) {
    return /*#__PURE__*/React.createElement("header", {
      style: {
        height: 'var(--topbar-h)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 28px',
        borderBottom: '1px solid var(--border-subtle)',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        font: 'var(--type-h3)',
        color: 'var(--text-strong)',
        textTransform: 'uppercase',
        letterSpacing: 'var(--tracking-display)'
      }
    }, title)), sub, right, /*#__PURE__*/React.createElement(IconButton, {
      icon: "bell",
      label: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F"
    }), /*#__PURE__*/React.createElement(PlayerAvatar, {
      name: "\u041C\u0430\u0448\u0430 \u041A",
      color: "var(--player-1)",
      size: 34
    }));
  }
  Object.assign(window, {
    Sidebar,
    Topbar
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/event-app/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/event-app/data.jsx
try { (() => {
const PLAYERS = [{
  id: 'masha',
  name: 'Маша К',
  color: 'var(--player-1)',
  terr: 12,
  done: 4,
  hours: 61
}, {
  id: 'dima',
  name: 'Дима',
  color: 'var(--player-2)',
  terr: 9,
  done: 3,
  hours: 48
}, {
  id: 'lesha',
  name: 'Лёша П',
  color: 'var(--player-3)',
  terr: 7,
  done: 2,
  hours: 55
}, {
  id: 'olya',
  name: 'Оля',
  color: 'var(--player-4)',
  terr: 5,
  done: 2,
  hours: 22
}, {
  id: 'katya',
  name: 'Катя',
  color: 'var(--player-5)',
  terr: 3,
  done: 1,
  hours: 17
}];
const GAMES = [{
  id: 1,
  title: 'Hollow Knight',
  platform: 'Switch',
  status: 'playing',
  progress: 62,
  hours: 24,
  reward: 3,
  player: 'masha'
}, {
  id: 2,
  title: 'Celeste',
  platform: 'PC',
  status: 'done',
  progress: 100,
  hours: 11,
  reward: 2,
  player: 'masha'
}, {
  id: 3,
  title: 'Disco Elysium',
  platform: 'PC',
  status: 'playing',
  progress: 30,
  hours: 14,
  reward: 4,
  player: 'masha'
}, {
  id: 4,
  title: 'Outer Wilds',
  platform: 'PS5',
  status: 'backlog',
  progress: 0,
  hours: 0,
  reward: 3,
  player: 'masha'
}, {
  id: 5,
  title: 'Hades',
  platform: 'Switch',
  status: 'done',
  progress: 100,
  hours: 19,
  reward: 2,
  player: 'masha'
}, {
  id: 6,
  title: 'Persona 5 Royal',
  platform: 'PS5',
  status: 'dropped',
  progress: 18,
  hours: 16,
  reward: 5,
  player: 'masha'
}];
const FEED = [{
  who: 'dima',
  text: 'прошёл Inscryption и захватил «Ржавые холмы»',
  t: '12 мин'
}, {
  who: 'masha',
  text: 'наиграла 3 ч в Hollow Knight',
  t: '1 ч'
}, {
  who: 'lesha',
  text: 'отбил «Северный лес» у Оли',
  t: '3 ч'
}, {
  who: 'katya',
  text: 'добавила в список Return of the Obra Dinn',
  t: 'вчера'
}];
// 11 x 7 hex map: owner index per cell (-1 neutral)
const MAP_W = 11,
  MAP_H = 7;
const OWN = [0, 0, 0, -1, 1, 1, 1, -1, -1, 2, 2, 0, 0, 0, 0, -1, 1, 1, 1, -1, 2, 2, -1, 0, 0, 0, -1, 1, 1, -1, 2, 2, 2, 3, 3, -1, 0, 0, -1, -1, -1, 2, 2, -1, 3, 3, 3, -1, -1, 4, 4, -1, -1, -1, -1, 3, 3, -1, -1, 4, 4, -1, -1, 1, -1, -1, -1, -1, -1, -1, -1, 4, -1, -1, -1, -1, -1];
const REGION_NAMES = ['Северный лес', 'Ржавые холмы', 'Пиксельная долина', 'Остров сейвов', 'Болото бэклога', 'Башня боссов'];
Object.assign(window, {
  PLAYERS,
  GAMES,
  FEED,
  MAP_W,
  MAP_H,
  OWN,
  REGION_NAMES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/event-app/data.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.GameCard = __ds_scope.GameCard;

__ds_ns.HexTile = __ds_scope.HexTile;

__ds_ns.PlayerAvatar = __ds_scope.PlayerAvatar;

__ds_ns.StatTile = __ds_scope.StatTile;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
