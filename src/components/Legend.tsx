import { FAMILY_COLORS } from '../styles/theme';
import type { NodeFamily } from '../types';

const families: NodeFamily[] = ['foundations', 'ai-ml', 'llm-building', 'production', 'strategy'];

export function Legend() {
  return (
    <div style={{
      position: 'absolute',
      bottom: 16,
      left: 16,
      zIndex: 10,
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '10px 14px',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      minWidth: 160,
    }}>
      <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 2 }}>
        Legend
      </span>

      {families.map(f => (
        <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: FAMILY_COLORS[f].dot, flexShrink: 0 }} />
          <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{FAMILY_COLORS[f].label}</span>
        </div>
      ))}

      <div style={{ width: '100%', height: 1, background: 'var(--border)', margin: '2px 0' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <svg width="22" height="8" style={{ flexShrink: 0 }}>
          <line x1="0" y1="4" x2="16" y2="4" stroke="var(--border-hover)" strokeWidth="1.5" />
          <polygon points="16,1 22,4 16,7" fill="var(--border-hover)" />
        </svg>
        <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Hard prereq</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <svg width="22" height="8" style={{ flexShrink: 0 }}>
          <line x1="0" y1="4" x2="16" y2="4" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="16,1 22,4 16,7" fill="var(--text-muted)" />
        </svg>
        <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Soft prereq</span>
      </div>

      <div style={{ width: '100%', height: 1, background: 'var(--border)', margin: '2px 0' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>Intensity</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ display: 'flex', gap: 2 }}>
            {[1,2,3].map(i => <span key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: '#3b82f6' }} />)}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Coding</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ display: 'flex', gap: 2 }}>
            {[1,2,3].map(i => <span key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: '#8b5cf6' }} />)}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Theory</span>
        </div>
      </div>
    </div>
  );
}
