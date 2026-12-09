export type SummaryTone = 'active' | 'critical' | 'stable';

export type SummaryStat = {
  label: string;
  value: number;
  icon: string;
  tone: SummaryTone;
};
