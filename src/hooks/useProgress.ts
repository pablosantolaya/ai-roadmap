import { useState, useCallback } from 'react';
import type { NodeStatus } from '../types';

const STORAGE_KEY = 'ai-roadmap-progress';

function loadProgress(): Record<string, NodeStatus> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: Record<string, NodeStatus>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useProgress() {
  const [progress, setProgress] = useState<Record<string, NodeStatus>>(loadProgress);

  const setStatus = useCallback((nodeId: string, status: NodeStatus) => {
    setProgress(prev => {
      const next = { ...prev, [nodeId]: status };
      saveProgress(next);
      return next;
    });
  }, []);

  const getStatus = useCallback(
    (nodeId: string): NodeStatus => progress[nodeId] ?? 'not-started',
    [progress]
  );

  const completedCount = Object.values(progress).filter(s => s === 'complete').length;
  const inProgressCount = Object.values(progress).filter(s => s === 'in-progress').length;

  return { progress, setStatus, getStatus, completedCount, inProgressCount };
}
