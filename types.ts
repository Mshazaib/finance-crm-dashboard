
export interface Metric {
  id: string;
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  format?: 'currency' | 'percentage' | 'number';
}

export interface RevenueData {
  date: string;
  revenue: number;
  target: number;
}

export interface UsageData {
  category: string;
  value: number;
}

export interface Customer {
  id: string;
  name: string;
  plan: 'Pro' | 'Enterprise' | 'Team';
  status: 'Active' | 'Churned' | 'Trial';
  mrr: number;
  joined: string;
}

export type TimeRange = '7D' | '30D' | '90D' | '1Y';
