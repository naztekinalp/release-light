export interface ChecklistItem {
  id: string;
  category: 'Quality' | 'Risk' | 'Process';
  description: string;
  completed: boolean;
  weight: number;
}

export function evaluateChecklist(items: ChecklistItem[]): number {
  const total = items.reduce((sum, i) => sum + i.weight, 0);
  const done = items.filter(i => i.completed).reduce((sum, i) => sum + i.weight, 0);
  return total === 0 ? 0 : Math.round((done / total) * 100);
}
