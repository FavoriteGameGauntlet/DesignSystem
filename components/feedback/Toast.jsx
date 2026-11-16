import React from 'react';
import { Icon } from '../core/Icon.jsx';
const T = { info: ['info', 'var(--info)'], success: ['check-circle-2', 'var(--success)'], danger: ['alert-triangle', 'var(--danger)'], capture: ['flag', 'var(--accent)'] };
export function Toast({ tone = 'info', title, children, onClose, style }) {
  const [ic, c] = T[tone] || T.info;
  return (
    <div role="status" style={{ display: 'flex', gap: 12, alignItems: 'flex-start', width: 360, maxWidth: '100%', padding: '14px 14px 14px 16px', borderRadius: 'var(--radius-md)', background: 'var(--surface-floating)', color: 'var(--text-on-floating)', border: '1px solid var(--border-floating)', boxShadow: 'var(--shadow-3)', ...style }}>
      <Icon name={ic} size={20} color={c} style={{ marginTop: 1 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ font: '700 14px/1.3 var(--font-display)', marginBottom: children ? 2 : 0 }}>{title}</div>}
        {children && <div style={{ font: 'var(--type-body-sm)', color: 'var(--text-on-floating-muted)' }}>{children}</div>}
      </div>
      {onClose && <button aria-label="Закрыть" onClick={onClose} style={{ background: 'none', border: 0, color: 'var(--navy-300)', cursor: 'pointer', padding: 2, display: 'flex' }}><Icon name="x" size={16} /></button>}
    </div>
  );
}
