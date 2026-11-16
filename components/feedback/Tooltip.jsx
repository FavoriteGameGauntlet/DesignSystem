import React from 'react';
export function Tooltip({ content, placement = 'top', children }) {
  const [open, setOpen] = React.useState(false);
  const pos = placement === 'bottom' ? { top: '100%', marginTop: 8 } : { bottom: '100%', marginBottom: 8 };
  return (
    <span style={{ position: 'relative', display: 'inline-flex' }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children}
      {open && <span role="tooltip" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', ...pos, whiteSpace: 'nowrap', padding: '6px 10px', borderRadius: 'var(--radius-sm)', background: 'var(--surface-floating)', color: 'var(--text-on-floating)', border: '1px solid var(--border-floating)', font: '500 12px/1.3 var(--font-body)', boxShadow: 'var(--shadow-2)', zIndex: 50, pointerEvents: 'none' }}>{content}</span>}
    </span>
  );
}
