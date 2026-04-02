import { useState } from 'react';
import { X, ChevronDown, ChevronRight, BookOpen, Code2, Globe, Wrench, ArrowRight } from 'lucide-react';
import type { TopicNode, NodeStatus, ResourceType } from '../types';
import { FAMILY_COLORS, PRIORITY_COLORS, ROLE_LABELS, ROLE_COLORS } from '../styles/theme';
import { useStore } from '../store/useStore';
import { useProgress } from '../hooks/useProgress';
import { NODES } from '../data/roadmap';

const RESOURCE_ICONS: Record<ResourceType, React.ReactNode> = {
  course: <BookOpen size={12} />,
  doc: <Globe size={12} />,
  book: <BookOpen size={12} />,
  tool: <Wrench size={12} />,
};

function Section({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 20px',
          background: 'none',
          border: 'none',
          color: 'var(--text-primary)',
          fontSize: 12,
          fontWeight: 600,
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        {title}
        {open ? <ChevronDown size={14} color="var(--text-muted)" /> : <ChevronRight size={14} color="var(--text-muted)" />}
      </button>
      {open && <div style={{ padding: '0 20px 14px' }}>{children}</div>}
    </div>
  );
}

function NodeChip({ nodeId, label }: { nodeId: string; label: string }) {
  const { setSelectedNode, setHighlightedNodeId } = useStore();

  const handleClick = () => {
    const node = NODES.find(n => n.id === nodeId);
    if (node) {
      setSelectedNode(node);
      setHighlightedNodeId(nodeId);
      setTimeout(() => setHighlightedNodeId(null), 2000);
    }
  };

  return (
    <button
      onClick={handleClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 8px',
        borderRadius: 5,
        border: '1px solid var(--border)',
        background: 'var(--bg-node)',
        color: 'var(--text-secondary)',
        fontSize: 11,
        cursor: 'pointer',
        transition: 'all 0.15s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border-hover)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
      }}
    >
      <ArrowRight size={10} />
      {label}
    </button>
  );
}

const STATUS_OPTIONS: { value: NodeStatus; label: string; color: string }[] = [
  { value: 'not-started', label: 'Not Started', color: 'var(--text-muted)' },
  { value: 'in-progress', label: 'In Progress', color: 'var(--status-in-progress)' },
  { value: 'complete', label: 'Complete', color: 'var(--status-complete)' },
];

export function SidePanel({ node }: { node: TopicNode }) {
  const { setSelectedNode } = useStore();
  const { getStatus, setStatus } = useProgress();
  const status = getStatus(node.id);
  const colors = FAMILY_COLORS[node.family];

  const prereqNodes = NODES.filter(n => node.prereqs.includes(n.id));
  const softPrereqNodes = NODES.filter(n => node.softPrereqs.includes(n.id));
  const unlockNodes = NODES.filter(n => node.unlocks.includes(n.id));

  return (
    <div style={{
      position: 'fixed',
      top: 56,
      right: 0,
      bottom: 0,
      width: 380,
      background: 'var(--bg-surface)',
      borderLeft: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100,
      animation: 'slide-in 0.2s ease',
      boxShadow: 'var(--shadow)',
    }}>
      {/* Header */}
      <div style={{
        padding: '14px 20px 12px',
        borderBottom: `2px solid ${colors.dot}`,
        background: colors.bg,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ flex: 1, paddingRight: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors.dot, flexShrink: 0 }} />
              <span style={{ fontSize: 10, color: colors.dot, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {colors.label}
              </span>
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: 6 }}>
              {node.title}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <span style={{
                fontSize: 10,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: PRIORITY_COLORS[node.priority],
              }}>
                {node.priority}
              </span>
              <span style={{ color: 'var(--border)', fontSize: 10 }}>·</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Code2 size={10} color="#3b82f6" />
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                  {'●'.repeat(node.codingIntensity)}{'○'.repeat(3 - node.codingIntensity)}
                </span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)', margin: '0 2px' }}>·</span>
                <BookOpen size={10} color="#8b5cf6" />
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                  {'●'.repeat(node.theoryIntensity)}{'○'.repeat(3 - node.theoryIntensity)}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedNode(null)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: 4,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>

        {/* Definition */}
        <Section title="What is this?" defaultOpen>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {node.definition}
          </p>
        </Section>

        {/* Subtopics */}
        <Section title={`Subtopics (${node.subtopics.length})`} defaultOpen>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {node.subtopics.map(sub => (
              <div key={sub.title}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>
                  {sub.title}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {sub.definition}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Prereqs & Unlocks */}
        <Section title="Connections">
          {prereqNodes.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                Requires first
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {prereqNodes.map(n => <NodeChip key={n.id} nodeId={n.id} label={n.title} />)}
              </div>
            </div>
          )}
          {softPrereqNodes.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                Helpful to have
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {softPrereqNodes.map(n => <NodeChip key={n.id} nodeId={n.id} label={n.title} />)}
              </div>
            </div>
          )}
          {unlockNodes.length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: colors.dot, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                Unlocks
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {unlockNodes.map(n => <NodeChip key={n.id} nodeId={n.id} label={n.title} />)}
              </div>
            </div>
          )}
          {prereqNodes.length === 0 && softPrereqNodes.length === 0 && unlockNodes.length === 0 && (
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>No connections defined.</p>
          )}
        </Section>

        {/* Resources */}
        <Section title={`Resources (${node.resources.length})`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {node.resources.map(r => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 10px',
                  borderRadius: 7,
                  border: '1px solid var(--border)',
                  background: 'var(--bg-node)',
                  textDecoration: 'none',
                  color: 'var(--text-secondary)',
                  fontSize: 12,
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = colors.dot;
                  (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)';
                  (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)';
                }}
              >
                <span style={{ color: colors.dot, flexShrink: 0 }}>{RESOURCE_ICONS[r.type]}</span>
                <span style={{ flex: 1 }}>{r.label}</span>
                <span style={{
                  fontSize: 9,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.05em',
                  flexShrink: 0,
                }}>
                  {r.type}
                </span>
              </a>
            ))}
          </div>
        </Section>

        {/* Relevant For */}
        <Section title="Relevant For">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {node.roles.map(role => (
              <span key={role} style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: 5,
                background: `${ROLE_COLORS[role]}18`,
                border: `1px solid ${ROLE_COLORS[role]}40`,
                color: ROLE_COLORS[role],
              }}>
                {ROLE_LABELS[role]}
              </span>
            ))}
          </div>
        </Section>

        {/* Mastery Project */}
        <Section title="Mastery Project">
          <div style={{
            padding: '10px 12px',
            borderRadius: 8,
            background: `${colors.dot}10`,
            border: `1px solid ${colors.dot}30`,
          }}>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {node.masteryProject}
            </p>
          </div>
        </Section>

      </div>

      {/* Progress Footer */}
      <div style={{
        padding: '12px 20px',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        flexShrink: 0,
      }}>
        <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: 8 }}>
          My Progress
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {STATUS_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setStatus(node.id, opt.value)}
              style={{
                flex: 1,
                padding: '6px 4px',
                borderRadius: 6,
                border: `1.5px solid ${status === opt.value ? opt.color : 'var(--border)'}`,
                background: status === opt.value ? `${opt.color}18` : 'var(--bg-node)',
                color: status === opt.value ? opt.color : 'var(--text-muted)',
                fontSize: 10,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                textAlign: 'center',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
