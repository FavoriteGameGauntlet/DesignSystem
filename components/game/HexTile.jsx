import React from 'react';
export function HexTile({ color, size = 56, label, selected, contested, onClick, style }) {
  const [hover, setHover] = React.useState(false);
  const fill = color || 'var(--territory-neutral)';
  return (
    <span onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ position: 'relative', display: 'inline-flex', width: size, height: size * 1.1547, flex: 'none', cursor: onClick ? 'pointer' : 'default', transform: hover && onClick ? 'scale(1.06)' : 'none', transition: 'transform var(--dur-base) var(--ease-snap)', ...style }}>
      <span style={{ position: 'absolute', inset: 0, clipPath: 'var(--hex-clip)', background: selected ? 'var(--border-strong)' : 'transparent' }} />
      <span style={{ position: 'absolute', inset: selected ? 3 : 0, clipPath: 'var(--hex-clip)', background: fill, filter: hover && onClick ? 'brightness(1.08)' : 'none',
        backgroundImage: contested ? 'repeating-linear-gradient(135deg, rgba(27,23,64,.22) 0 4px, transparent 4px 9px)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', font: '800 ' + Math.round(size * 0.24) + 'px/1 var(--font-display)', color: 'var(--fgg-navy)' }}>{label}</span>
    </span>
  );
}
