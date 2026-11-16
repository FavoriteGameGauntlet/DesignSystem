import React from 'react';
import { Icon } from './Icon.jsx';
const SIZES = { sm: { h: 32, px: 12, fs: 13, ic: 16 }, md: { h: 40, px: 16, fs: 14, ic: 18 }, lg: { h: 52, px: 22, fs: 16, ic: 20 } };
const VARIANTS = {
  primary: { bg: 'var(--accent)', hover: 'var(--accent-hover)', press: 'var(--accent-press)', fg: 'var(--text-on-accent)', bd: 'transparent' },
  secondary: { bg: 'var(--surface-contrast)', hover: 'var(--surface-contrast-hover)', press: 'var(--surface-contrast-press)', fg: 'var(--text-on-contrast)', bd: 'transparent' },
  outline: { bg: 'transparent', hover: 'var(--surface-sunken)', press: 'var(--border-default)', fg: 'var(--text-strong)', bd: 'var(--border-strong)' },
  ghost: { bg: 'transparent', hover: 'var(--surface-sunken)', press: 'var(--border-default)', fg: 'var(--text-strong)', bd: 'transparent' },
  danger: { bg: 'var(--danger)', hover: '#EF5D62', press: 'var(--red-700)', fg: '#fff', bd: 'transparent' },
};
export function Button({ variant = 'primary', size = 'md', icon, iconRight, fullWidth, disabled, children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const s = SIZES[size] || SIZES.md, v = VARIANTS[variant] || VARIANTS.primary;
  return (
    <button disabled={disabled} {...rest}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: s.h, padding: '0 ' + s.px + 'px', width: fullWidth ? '100%' : undefined,
        font: '700 ' + s.fs + 'px/1 var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase',
        color: v.fg, background: disabled ? v.bg : press ? v.press : hover ? v.hover : v.bg, border: 'var(--border-width-strong) solid ' + v.bd,
        borderRadius: 'var(--radius-sm)', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1,
        transform: press && !disabled ? 'translateY(1px)' : 'none', transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)', whiteSpace: 'nowrap', ...style }}>
      {icon && <Icon name={icon} size={s.ic} />}{children}{iconRight && <Icon name={iconRight} size={s.ic} />}
    </button>
  );
}
