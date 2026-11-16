import React from 'react';
const TONES = {
  neutral: ['var(--surface-sunken)', 'var(--text-muted)'], accent: ['var(--accent)', 'var(--text-on-accent)'], navy: ['var(--surface-contrast)', 'var(--text-on-contrast)'],
  success: ['var(--success-soft)', 'var(--success-text)'], danger: ['var(--danger-soft)', 'var(--danger-text)'], info: ['var(--info-soft)', 'var(--info-text)'],
};
export function Badge({ tone = 'neutral', dot, children, style, ...rest }) {
  const [bg, fg] = TONES[tone] || TONES.neutral;
  return (
    <span {...rest} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 22, padding: '0 8px', borderRadius: 'var(--radius-xs)', background: bg, color: fg, font: '700 11px/1 var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', whiteSpace: 'nowrap', ...style }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: 'currentColor' }} />}{children}
    </span>
  );
}
