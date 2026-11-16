import React from 'react';
export function Card({ padding = 20, interactive, accent, elevated, children, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const lift = interactive && hover;
  return (
    <div {...rest} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ position: 'relative', background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', padding,
        boxShadow: lift ? 'var(--shadow-2)' : elevated ? 'var(--shadow-2)' : 'var(--shadow-1)', transform: lift ? 'translateY(-2px)' : 'none',
        transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)', cursor: interactive ? 'pointer' : undefined, overflow: 'hidden', ...style }}>
      {accent && <span style={{ position: 'absolute', top: 0, left: 20, width: 40, height: 4, borderRadius: '0 0 3px 3px', background: accent === true ? 'var(--accent)' : accent }} />}
      {children}
    </div>
  );
}
