import type { NodeFamily } from '../types';

export const FAMILY_COLORS: Record<NodeFamily, { bg: string; border: string; dot: string; label: string }> = {
  foundations: {
    bg: 'var(--family-foundations-bg)',
    border: 'var(--family-foundations-border)',
    dot: '#3b82f6',
    label: 'Foundations',
  },
  'ai-ml': {
    bg: 'var(--family-ai-ml-bg)',
    border: 'var(--family-ai-ml-border)',
    dot: '#f59e0b',
    label: 'AI / ML Core',
  },
  'llm-building': {
    bg: 'var(--family-llm-bg)',
    border: 'var(--family-llm-border)',
    dot: '#8b5cf6',
    label: 'LLM Building',
  },
  production: {
    bg: 'var(--family-production-bg)',
    border: 'var(--family-production-border)',
    dot: '#64748b',
    label: 'Production',
  },
  strategy: {
    bg: 'var(--family-strategy-bg)',
    border: 'var(--family-strategy-border)',
    dot: '#10b981',
    label: 'Strategy',
  },
};

export const COLUMN_LABELS: Record<number, string> = {
  1: 'Foundations',
  2: 'AI / ML Core',
  3: 'LLM Building',
  4: 'Production',
  5: 'Strategy',
};

export const PRIORITY_COLORS: Record<string, string> = {
  essential: '#ef4444',
  important: '#f59e0b',
  optional: '#6b7280',
};

export const ROLE_LABELS: Record<string, string> = {
  consulting: 'Consulting',
  'b2b-product': 'B2B Product',
  personal: 'Personal',
  foundational: 'Foundational',
};

export const ROLE_COLORS: Record<string, string> = {
  consulting: '#3b82f6',
  'b2b-product': '#8b5cf6',
  personal: '#10b981',
  foundational: '#f59e0b',
};
