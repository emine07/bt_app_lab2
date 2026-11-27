export type FilterType = 'all' | 'active' | 'completed';

export type TaskCategory = 'general' | 'work' | 'personal' | 'creative';

export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
  category?: TaskCategory;
}

export interface TodoStats {
  total: number;
  completed: number;
  active: number;
  completionRate: number;
}
