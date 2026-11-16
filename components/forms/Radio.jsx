import React from 'react';
export function Radio({ checked, onChange, label, name, value, disabled, style }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, font: 'var(--type-body)', color: 'var(--text-body)', ...style }}>
      <input type="radio" name={name} value={value} checked={!!checked} disabled={disabled} onChange={() => onChange && onChange(value)} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
      <span style={{ width: 20, height: 20, flex: 'none', borderRadius: 99, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-card)', border: 'var(--border-width-strong) solid ' + (checked ? 'var(--border-strong)' : 'var(--border-default)') }}>
        {checked && <span style={{ width: 10, height: 10, borderRadius: 99, background: 'var(--accent)' }} />}
      </span>
      {label}
    </label>
  );
}
