
export type Metric = 'steps' | 'calories' | 'sleep' | 'weight' | 'body-stats';

export type Activity = {
  id: string;
  metric: Metric | 'workout';
  value: number;
  unit: string;
  timestamp: string;
  note?: string;
};
