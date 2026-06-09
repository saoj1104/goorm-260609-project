export interface StudyItem {
  id: string;
  title: string;
  createdAt: string;
}

export interface EventRecord {
  id: string;
  itemId: string;
  result: 'AWARE' | 'UNAWARE';
  memo?: string;
  createdAt: string;
}

export interface DailySummary {
  date: string;
  awareCount: number;
  unawareCount: number;
  awarenessRate: number;
}
