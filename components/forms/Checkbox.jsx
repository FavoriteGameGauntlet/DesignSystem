import React from 'react';
import { Icon } from '../core/Icon.jsx';
export function Checkbox({ checked, onChange, label, disabled, style }) {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, font: 'var(--type-body)', color: 'var(--text-body)', ...style }}>
      <input type="checkbox" checked={!!checked} disabled={disabled} onChange={(e) => onChange && onChange(e.target.checked)} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
      <span style={{ width: 20, height: 20, flex: 'none', borderRadius: 'var(--radius-xs)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: checked ? 'var(--accent)' : 'var(--surface-card)', border: 'var(--border-width-strong) solid ' + (checked ? 'var(--accent)' : 'var(--border-default)'), color: 'var(--fgg-navy)', transition: 'background var(--dur-fast) var(--ease-out)' }}>
        {checked && <Icon name="check" size={14} />}
      </span>
      {label}
    </label>
  );
}
