import React from 'react';
export function Tabs({ items = [], value, onChange, variant = 'underline', style }) {
  const pill = variant === 'pill';
  return (
    <div role="tablist" style={{ display: 'flex', gap: pill ? 4 : 24, padding: pill ? 4 : 0, background: pill ? 'var(--surface-sunken)' : 'transparent', borderRadius: pill ? 'var(--radius-md)' : 0, borderBottom: pill ? 0 : '1px solid var(--border-subtle)', ...style }}>
      {items.map((it) => {
        const t = typeof it === 'string' ? { value: it, label: it } : it;
        const on = t.value === value;
        return (
          <button key={t.value} role="tab" aria-selected={on} onClick={() => onChange && onChange(t.value)}
            style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 6, border: 0, cursor: 'pointer', background: pill ? (on ? 'var(--surface-card)' : 'transparent') : 'transparent', boxShadow: pill && on ? 'var(--shadow-1)' : 'none',
              height: pill ? 34 : 44, padding: pill ? '0 14px' : 0, borderRadius: pill ? 'var(--radius-sm)' : 0, font: '700 13px/1 var(--font-display)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: on ? 'var(--text-strong)' : 'var(--text-muted)' }}>
            {t.label}{t.count != null && <span style={{ fontFamily: 'var(--font-mono)', letterSpacing: 0, fontWeight: 500, color: 'var(--text-subtle)' }}>{t.count}</span>}
            {!pill && on && <span style={{ position: 'absolute', left: 0, right: 0, bottom: -1, height: 3, borderRadius: 2, background: 'var(--accent)' }} />}
          </button>
        );
      })}
    </div>
  );
}
