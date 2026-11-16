import React from 'react';
import { IconButton } from '../core/IconButton.jsx';
export function Dialog({ open = true, title, children, actions, onClose, width = 480, inline, style }) {
  if (!open) return null;
  const box = (
    <div role="dialog" aria-modal="true" style={{ width, maxWidth: '100%', background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-3)', border: '1px solid var(--border-subtle)', overflow: 'hidden', ...style }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '22px 22px 0 24px' }}>
        <div style={{ flex: 1, font: 'var(--type-h3)', color: 'var(--text-strong)' }}>{title}</div>
        {onClose && <IconButton icon="x" label="Закрыть" size="sm" onClick={onClose} />}
      </div>
      <div style={{ padding: '12px 24px 24px', font: 'var(--type-body)', color: 'var(--text-body)' }}>{children}</div>
      {actions && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '16px 24px', background: 'var(--surface-sunken)' }}>{actions}</div>}
    </div>
  );
  if (inline) return box;
  return <div onClick={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }} style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'var(--surface-overlay)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>{box}</div>;
}
