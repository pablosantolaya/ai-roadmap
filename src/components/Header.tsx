import { Sun, Moon } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useProgress } from '../hooks/useProgress';
import type { ActiveFilter } from '../types';
import { NODES } from '../data/roadmap';

const FILTERS: { value: ActiveFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'b2b-product', label: 'B2B Product' },
  { value: 'personal', label: 'Personal' },
  { value: 'essential', label: 'Essential Only' },
];

export function Header() {
  const { theme, toggleTheme, activeFilter, setActiveFilter } = useStore();
  const { completedCount, inProgressCount } = useProgress();
  const total = NODES.length;
  const pct = Math.round((completedCount / total) * 100);

  return (
    <header style={{
      height: 56,
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 20px',
      gap: 20,
      flexShrink: 0,
      zIndex: 200,
      position: 'relative',
    }}>
      {/* Title */}
      <div style={{ flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
          AI Skills Roadmap
        </span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 8 }}>
          McKinsey · B2B · Personal
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ flex: 1, maxWidth: 280, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          flex: 1,
          height: 4,
          borderRadius: 2,
          background: 'var(--border)',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
            borderRadius: 2,
            transition: 'width 0.4s ease',
          }} />
        </div>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>
          {completedCount}/{total}
          {inProgressCount > 0 && (
            <span style={{ color: 'var(--status-in-progress)', marginLeft: 4 }}>
              · {inProgressCount} in progress
            </span>
          )}
        </span>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 5, flex: 1 }}>
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            style={{
              padding: '4px 10px',
              borderRadius: 5,
              border: `1px solid ${activeFilter === f.value ? 'var(--border-hover)' : 'var(--border)'}`,
              background: activeFilter === f.value ? 'var(--bg-node-hover)' : 'transparent',
              color: activeFilter === f.value ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '5px 10px',
          borderRadius: 6,
          border: '1px solid var(--border)',
          background: 'transparent',
          color: 'var(--text-secondary)',
          fontSize: 11,
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          flexShrink: 0,
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)';
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-hover)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
        }}
      >
        {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </header>
  );
}
