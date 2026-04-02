export type NodeFamily = 'foundations' | 'ai-ml' | 'llm-building' | 'production' | 'strategy';
export type NodeRole = 'consulting' | 'b2b-product' | 'personal' | 'foundational';
export type NodePriority = 'essential' | 'important' | 'optional';
export type NodeStatus = 'not-started' | 'in-progress' | 'complete';
export type ResourceType = 'course' | 'doc' | 'book' | 'tool';
export type ActiveFilter = 'all' | NodeRole | 'essential';

export interface Subtopic {
  title: string;
  definition: string;
}

export interface Resource {
  label: string;
  url: string;
  type: ResourceType;
}

export interface TopicNode extends Record<string, unknown> {
  id: string;
  title: string;
  column: 1 | 2 | 3 | 4 | 5;
  family: NodeFamily;
  definition: string;
  subtopics: Subtopic[];
  resources: Resource[];
  prereqs: string[];
  softPrereqs: string[];
  unlocks: string[];
  roles: NodeRole[];
  masteryProject: string;
  priority: NodePriority;
  codingIntensity: 1 | 2 | 3;
  theoryIntensity: 1 | 2 | 3;
}
