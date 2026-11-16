import React from 'react';
export function ProgressBar({ value = 0, max = 100, color = 'var(--accent)', size = 'md', label, showValue, style }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const h = { sm: 4, md: 8, lg: 12 }[size] || 8;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {(label || showValue) && <div style={{ display: 'flex', justifyContent: 'space-between', font: '700 12px/1 var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }}><span>{label}</span>{showValue && <span style={{ fontFamily: 'var(--font-mono)', letterSpacing: 0, color: 'var(--text-strong)' }}>{Math.round(pct)}%</span>}</div>}
      <div style={{ height: h, borderRadius: 99, background: 'var(--surface-sunken)', overflow: 'hidden' }}>
        <div style={{ width: pct + '%', height: '100%', borderRadius: 99, background: color, transition: 'width var(--dur-slow) var(--ease-out)' }} />
      </div>
    </div>
  );
}
