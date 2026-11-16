import React from 'react';
import { Icon } from '../core/Icon.jsx';
function Field({ label, hint, error, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, font: 'var(--type-body-sm)' }}>
      {label && <span style={{ font: '700 12px/1 var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{label}</span>}
      {children}
      {(error || hint) && <span style={{ font: 'var(--type-caption)', color: error ? 'var(--danger-text)' : 'var(--text-subtle)' }}>{error || hint}</span>}
    </label>
  );
}
export function Input({ label, hint, error, icon, disabled, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <Field label={label} hint={hint} error={error}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8, height: 44, padding: '0 14px', borderRadius: 'var(--radius-sm)', background: disabled ? 'var(--surface-sunken)' : 'var(--surface-card)',
        border: 'var(--border-width) solid ' + (error ? 'var(--danger)' : focus ? 'var(--border-strong)' : 'var(--border-default)'), boxShadow: focus ? 'var(--shadow-focus)' : 'none', transition: 'box-shadow var(--dur-fast) var(--ease-out)', color: 'var(--text-muted)', ...style }}>
        {icon && <Icon name={icon} size={18} />}
        <input disabled={disabled} {...rest} onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }} onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: 'transparent', font: 'var(--type-body)', color: 'var(--text-strong)', boxShadow: 'none' }} />
      </span>
    </Field>
  );
}
