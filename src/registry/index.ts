import type { CategoryId, CategoryMeta, StructureProfile } from '@/core/types';
import { categories } from './categories';
import { plannedStructures } from './planned';
import { arrayStackProfile } from '@/structures/stacks/array-stack';

export const structures: StructureProfile[] = [
  arrayStackProfile,
  ...plannedStructures,
];

export function getStructureById(id: string): StructureProfile | undefined {
  return structures.find((s) => s.id === id);
}

export function getCategoryById(id: CategoryId): CategoryMeta | undefined {
  return categories.find((c) => c.id === id);
}
