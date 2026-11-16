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
export function Select({ label, hint, error, options = [], placeholder, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  return (
    <Field label={label} hint={hint} error={error}>
      <span style={{ position: 'relative', display: 'flex' }}>
        <select {...rest} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ appearance: 'none', WebkitAppearance: 'none', width: '100%', height: 44, padding: '0 40px 0 14px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-card)', color: 'var(--text-strong)', font: 'var(--type-body)', cursor: 'pointer',
            border: 'var(--border-width) solid ' + (error ? 'var(--danger)' : focus ? 'var(--border-strong)' : 'var(--border-default)'), boxShadow: focus ? 'var(--shadow-focus)' : 'none', outline: 0, ...style }}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => { const v = typeof o === 'string' ? { value: o, label: o } : o; return <option key={v.value} value={v.value}>{v.label}</option>; })}
        </select>
        <Icon name="chevron-down" size={18} color="var(--text-muted)" style={{ position: 'absolute', right: 12, top: 13, pointerEvents: 'none' }} />
      </span>
    </Field>
  );
}
