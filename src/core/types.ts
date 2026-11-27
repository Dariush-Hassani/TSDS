import type { ComponentType } from 'react';
import type { MDXProps } from 'mdx/types';

export type Locale = 'en' | 'fa';

export type LocalizedText = Record<Locale, string>;

export type CategoryId =
  | 'arrays'
  | 'linked-lists'
  | 'stacks'
  | 'queues'
  | 'hash-tables';

export type TabKey = 'schematic' | 'theory' | 'source' | 'pitfalls' | 'examples';

export type ComplexityTier = 'constant' | 'amortized' | 'logarithmic' | 'linear' | 'quadratic';

export interface ComplexityMetric {
  operation: string;
  notation: string;
  tier: ComplexityTier;
}

export interface OperationLogEntry {
  id: string;
  timestamp: string;
  operation: string;
  bigO: string;
  tier: ComplexityTier;
  costDetail: LocalizedText;
  result?: string;
  v8Note?: LocalizedText;
}

export interface BenchmarkScenarioMeta {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  iterations: number;
}

export interface BenchmarkResult {
  scenarioId: string;
  iterations: number;
  totalMs: number;
  opsPerSec: number;
  nsPerOp: number;
}

export interface VisualizerProps {
  onLog: (entry: Omit<OperationLogEntry, 'id' | 'timestamp'>) => void;
  onClearLog: () => void;
}

export interface CategoryMeta {
  id: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
  order: number;
}

export type ThumbnailKind =
  | 'stack-array'
  | 'stack-linked'
  | 'array-js'
  | 'array-typed'
  | 'array-dynamic'
  | 'linked-singly'
  | 'linked-doubly'
  | 'linked-indexed'
  | 'queue-naive'
  | 'queue-ring'
  | 'queue-deque'
  | 'hash-chaining'
  | 'hash-probing'
  | 'hash-map-object';

export interface StructureDocs {
  theory: Record<Locale, ComponentType<MDXProps>>;
  pitfalls: Record<Locale, ComponentType<MDXProps>>;
  examples: Record<Locale, ComponentType<MDXProps>>;
}

export interface StructureProfile {
  id: string;
  categoryId: CategoryId;
  status: 'ready' | 'planned';
  title: LocalizedText;
  shortDescription: LocalizedText;
  tags: string[];
  v8Focus: LocalizedText;
  complexitySummary: ComplexityMetric[];
  thumbnailKind: ThumbnailKind;
  sourceCode?: string;
  sourceFilename?: string;
  Visualizer?: ComponentType<VisualizerProps>;
  docs?: StructureDocs;
  benchmarks?: BenchmarkScenarioMeta[];
}
