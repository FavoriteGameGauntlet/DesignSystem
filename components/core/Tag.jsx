import React from 'react';
export function Tag({ selected, onRemove, onClick, children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span {...rest} onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 30, padding: '0 12px', borderRadius: 'var(--radius-pill)', font: '500 13px/1 var(--font-body)', cursor: onClick ? 'pointer' : 'default',
        background: selected ? 'var(--surface-contrast)' : hover && onClick ? 'var(--surface-sunken)' : 'var(--surface-card)', color: selected ? 'var(--text-on-contrast)' : 'var(--text-body)',
        border: 'var(--border-width) solid ' + (selected ? 'var(--surface-contrast)' : 'var(--border-default)'), transition: 'background var(--dur-fast) var(--ease-out)', ...style }}>
      {children}
      {onRemove && <span role="button" aria-label="Remove" onClick={(e) => { e.stopPropagation(); onRemove(); }} style={{ cursor: 'pointer', opacity: 0.6, fontSize: 15, lineHeight: 1 }}>×</span>}
    </span>
  );
}
