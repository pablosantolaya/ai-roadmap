import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { TopicNode as TopicNodeData } from '../types';
import { FAMILY_COLORS, PRIORITY_COLORS } from '../styles/theme';
import { useStore } from '../store/useStore';
import { useProgress } from '../hooks/useProgress';

type TopicNodeProps = NodeProps & {
  data: TopicNodeData & { dimmed?: boolean };
};

const IntensityDots = ({ value, color }: { value: 1 | 2 | 3; color: string }) => (
  <span style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
    {[1, 2, 3].map(i => (
      <span
        key={i}
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: i <= value ? color : 'var(--border)',
          flexShrink: 0,
        }}
      />
    ))}
  </span>
);

function TopicNodeComponent({ data, selected }: TopicNodeProps) {
  const { getStatus } = useProgress();
  const { highlightedNodeId } = useStore();
  const status = getStatus(data.id);
  const colors = FAMILY_COLORS[data.family];
  const isHighlighted = highlightedNodeId === data.id;
  const dimmed = data.dimmed && !selected && !isHighlighted;

  const borderColor = selected || isHighlighted
    ? colors.dot
    : status === 'complete'
      ? 'var(--status-complete)'
      : status === 'in-progress'
        ? 'var(--status-in-progress)'
        : colors.border;

  const nodeStyle: React.CSSProperties = {
    width: 200,
    minHeight: 72,
    background: colors.bg,
    border: `1.5px solid ${borderColor}`,
    borderRadius: 10,
    padding: '10px 12px 8px',
    cursor: 'pointer',
    position: 'relative',
    opacity: dimmed ? 0.25 : 1,
    transition: 'opacity 0.2s ease, border-color 0.15s ease, box-shadow 0.15s ease',
    boxShadow: selected
      ? `0 0 0 2px ${colors.dot}40, var(--shadow)`
      : isHighlighted
        ? `0 0 0 2px ${colors.dot}60`
        : status === 'in-progress'
          ? '0 0 0 0 rgba(245,158,11,0.3)'
          : 'none',
    animation: status === 'in-progress' ? 'pulse-border 2s infinite' : 'none',
  };

  const statusIcon = status === 'complete' ? '✓' : status === 'in-progress' ? '⏳' : null;

  return (
    <>
      <Handle type="target" position={Position.Left} style={{ opacity: 0, width: 8, height: 8 }} />
      <div style={nodeStyle}>
        {/* Status badge */}
        {statusIcon && (
          <span style={{
            position: 'absolute',
            top: 6,
            right: 8,
            fontSize: 10,
            color: status === 'complete' ? 'var(--status-complete)' : 'var(--status-in-progress)',
            fontWeight: 700,
          }}>
            {statusIcon}
          </span>
        )}

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
          <span style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: colors.dot,
            flexShrink: 0,
          }} />
          <span style={{
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.3,
            paddingRight: statusIcon ? 16 : 0,
          }}>
            {data.title}
          </span>
        </div>

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 6,
        }}>
          <span style={{
            fontSize: 9,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: PRIORITY_COLORS[data.priority],
            opacity: 0.9,
          }}>
            {data.priority}
          </span>
          <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            <IntensityDots value={data.codingIntensity} color="#3b82f6" />
            <span style={{ fontSize: 9, color: 'var(--text-muted)', lineHeight: 1 }}>|</span>
            <IntensityDots value={data.theoryIntensity} color="#8b5cf6" />
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Right} style={{ opacity: 0, width: 8, height: 8 }} />
    </>
  );
}

export const TopicNodeMemo = memo(TopicNodeComponent);
