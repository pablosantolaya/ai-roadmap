import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  MarkerType,
} from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';

import { NODES, EDGES } from '../data/roadmap';
import { TopicNodeMemo } from './TopicNode';
import { Legend } from './Legend';
import { useStore } from '../store/useStore';
import type { ActiveFilter, TopicNode } from '../types';
import { FAMILY_COLORS } from '../styles/theme';

const NODE_WIDTH = 200;
const NODE_HEIGHT = 72;
const COLUMN_GAP = 120;
const ROW_GAP = 20;

function buildLayout(): { nodes: Node[]; edges: Edge[] } {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: 'LR',
    ranksep: COLUMN_GAP,
    nodesep: ROW_GAP,
    align: 'UL',
  });

  NODES.forEach(n => {
    g.setNode(n.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  EDGES.forEach(e => {
    g.setEdge(e.source, e.target);
  });

  dagre.layout(g);

  const nodes: Node[] = NODES.map(n => {
    const { x, y } = g.node(n.id);
    return {
      id: n.id,
      type: 'topicNode',
      position: { x: x - NODE_WIDTH / 2, y: y - NODE_HEIGHT / 2 },
      data: n,
    };
  });

  const edges: Edge[] = EDGES.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    className: e.type,
    type: 'smoothstep',
    markerEnd: e.type === 'hard'
      ? { type: MarkerType.ArrowClosed, width: 10, height: 10, color: 'var(--border-hover)' }
      : { type: MarkerType.ArrowClosed, width: 10, height: 10, color: 'var(--text-muted)' },
    style: {
      stroke: e.type === 'hard' ? 'var(--border-hover)' : 'var(--text-muted)',
      strokeWidth: 1.5,
      strokeDasharray: e.type === 'soft' ? '5 4' : undefined,
    },
  }));

  return { nodes, edges };
}

function nodeMatchesFilter(node: TopicNode, filter: ActiveFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'essential') return node.priority === 'essential';
  return node.roles.includes(filter as any);
}

const nodeTypes = { topicNode: TopicNodeMemo };

const { nodes: layoutNodes, edges: layoutEdges } = buildLayout();

export function RoadmapGraph() {
  const { setSelectedNode, selectedNode, activeFilter, highlightedNodeId } = useStore();
  const [nodes, , onNodesChange] = useNodesState(layoutNodes);
  const [edges, , onEdgesChange] = useEdgesState(layoutEdges);

  const enrichedNodes = useMemo(() =>
    nodes.map(n => {
      const matches = nodeMatchesFilter(n.data as TopicNode, activeFilter);
      return {
        ...n,
        selected: selectedNode?.id === n.id,
        data: {
          ...n.data,
          dimmed: !matches,
          highlighted: highlightedNodeId === n.id,
        },
      };
    }),
    [nodes, activeFilter, selectedNode, highlightedNodeId]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node.data as TopicNode);
  }, [setSelectedNode]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  const minimapNodeColor = useCallback((node: Node) => {
    const data = node.data as TopicNode;
    return FAMILY_COLORS[data.family]?.dot ?? '#444';
  }, []);

  return (
    <div style={{ flex: 1, position: 'relative' }}>
      <ReactFlow
        nodes={enrichedNodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        minZoom={0.2}
        maxZoom={2}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        panOnDrag
        panOnScroll={false}
        zoomOnScroll
        attributionPosition="bottom-right"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="var(--border)"
        />
        <Controls showInteractive={false} position="top-right" />
        <MiniMap
          nodeColor={minimapNodeColor}
          position="bottom-right"
          style={{ width: 140, height: 90 }}
        />
      </ReactFlow>
      <Legend />
    </div>
  );
}
