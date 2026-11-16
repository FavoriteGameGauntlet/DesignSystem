import React from 'react';
export function Switch({ checked, onChange, label, disabled, style }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, font: 'var(--type-body)', color: 'var(--text-body)', ...style }}>
      <button type="button" role="switch" aria-checked={!!checked} disabled={disabled} onClick={() => onChange && onChange(!checked)}
        style={{ width: 40, height: 24, padding: 0, borderRadius: 99, border: 0, position: 'relative', cursor: 'inherit', background: checked ? 'var(--accent)' : 'var(--border-default)', transition: 'background var(--dur-base) var(--ease-out)' }}>
        <span style={{ position: 'absolute', top: 3, left: checked ? 19 : 3, width: 18, height: 18, borderRadius: 99, background: checked ? 'var(--fgg-navy)' : '#fff', boxShadow: 'var(--shadow-1)', transition: 'left var(--dur-base) var(--ease-snap)' }} />
      </button>
      {label}
    </label>
  );
}
