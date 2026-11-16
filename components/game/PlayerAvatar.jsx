import React from 'react';
export function PlayerAvatar({ name = '', color = 'var(--player-1)', size = 40, src, ring, style }) {
  const initials = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <span title={name} style={{ position: 'relative', display: 'inline-flex', flex: 'none', width: size, height: size * 1.1, ...style }}>
      {ring && <span style={{ position: 'absolute', inset: -3, clipPath: 'var(--hex-clip)', background: color }} />}
      <span style={{ position: 'absolute', inset: ring ? 0 : 0, clipPath: 'var(--hex-clip)', background: ring ? 'var(--surface-card)' : color }} />
      <span style={{ position: 'absolute', inset: ring ? 3 : 0, clipPath: 'var(--hex-clip)', background: src ? 'center/cover url(' + src + ')' : color, display: 'flex', alignItems: 'center', justifyContent: 'center', font: '800 ' + Math.round(size * 0.36) + 'px/1 var(--font-display)', color: 'var(--fgg-navy)' }}>{!src && initials}</span>
    </span>
  );
}
