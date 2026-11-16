import React from 'react';
import { Card } from '../core/Card.jsx';
import { Badge } from '../core/Badge.jsx';
import { ProgressBar } from '../feedback/ProgressBar.jsx';
import { PlayerAvatar } from './PlayerAvatar.jsx';
const STATUS = { backlog: ['neutral', 'В планах'], playing: ['accent', 'Играю'], done: ['success', 'Пройдено'], dropped: ['danger', 'Брошено'] };
export function GameCard({ title, platform, cover, status = 'playing', progress, hours, player, playerColor = 'var(--player-1)', reward, onClick, style }) {
  const [tone, txt] = STATUS[status] || STATUS.playing;
  return (
    <Card padding={0} interactive={!!onClick} onClick={onClick} style={{ display: 'flex', flexDirection: 'column', ...style }}>
      <div style={{ aspectRatio: '16/9', background: cover ? 'center/cover url(' + cover + ')' : 'repeating-linear-gradient(135deg, var(--navy-100) 0 10px, var(--navy-50) 10px 20px)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {!cover && <span style={{ font: 'var(--type-mono)', fontSize: 11, color: 'var(--text-subtle)' }}>cover art</span>}
        <span style={{ position: 'absolute', top: 10, left: 10 }}><Badge tone={tone}>{txt}</Badge></span>
        {reward != null && <span style={{ position: 'absolute', top: 10, right: 10 }}><Badge tone="navy">+{reward} тер.</Badge></span>}
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <div style={{ font: 'var(--type-h4)', color: 'var(--text-strong)' }}>{title}</div>
          <div style={{ font: 'var(--type-caption)', color: 'var(--text-muted)', marginTop: 2 }}>{[platform, hours != null && hours + ' ч'].filter(Boolean).join(' · ')}</div>
        </div>
        {progress != null && <ProgressBar value={progress} size="sm" color={playerColor} />}
        {player && <div style={{ display: 'flex', alignItems: 'center', gap: 8, font: 'var(--type-body-sm)', color: 'var(--text-body)' }}><PlayerAvatar name={player} color={playerColor} size={22} />{player}</div>}
      </div>
    </Card>
  );
}
