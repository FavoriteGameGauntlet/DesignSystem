import React from 'react';
import { Icon } from '../core/Icon.jsx';
export function StatTile({ label, value, suffix, icon, delta, inverse, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 16, borderRadius: 'var(--radius-lg)', background: inverse ? 'var(--surface-contrast)' : 'var(--surface-card)', border: inverse ? 0 : '1px solid var(--border-subtle)', color: inverse ? 'var(--text-on-contrast)' : 'var(--text-strong)', ...style }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, font: '700 11px/1 var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: inverse ? 'var(--navy-400)' : 'var(--text-muted)' }}>{icon && <Icon name={icon} size={14} />}{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ font: 'var(--type-stat)' }}>{value}</span>
        {suffix && <span style={{ font: '700 16px/1 var(--font-display)', color: 'var(--accent)' }}>{suffix}</span>}
        {delta && <span style={{ marginLeft: 'auto', font: '500 12px/1 var(--font-mono)', color: delta.startsWith('-') ? 'var(--danger-text)' : 'var(--success-text)' }}>{delta}</span>}
      </div>
    </div>
  );
}
