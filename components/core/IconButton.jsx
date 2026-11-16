import React from 'react';
import { Icon } from './Icon.jsx';
export function IconButton({ icon, size = 'md', variant = 'ghost', label, disabled, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const d = { sm: 32, md: 40, lg: 48 }[size] || 40;
  const filled = variant === 'primary', solid = variant === 'secondary';
  const bg = filled ? (hover ? 'var(--accent-hover)' : 'var(--accent)') : solid ? (hover ? 'var(--surface-contrast-hover)' : 'var(--surface-contrast)') : hover ? 'var(--surface-sunken)' : 'transparent';
  const fg = filled ? 'var(--text-on-accent)' : solid ? 'var(--text-on-contrast)' : 'var(--text-strong)';
  return (
    <button aria-label={label} title={label} disabled={disabled} {...rest} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ width: d, height: d, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 'var(--radius-sm)', border: variant === 'outline' ? 'var(--border-width-strong) solid var(--border-strong)' : 'none', background: bg, color: fg, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.4 : 1, transition: 'background var(--dur-fast) var(--ease-out)', padding: 0, ...style }}>
      <Icon name={icon} size={Math.round(d * 0.48)} />
    </button>
  );
}
