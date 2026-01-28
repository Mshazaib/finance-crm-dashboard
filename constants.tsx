
import React from 'react';
import { Metric, RevenueData, UsageData, Customer } from './types';

export const METRICS: Metric[] = [
  { id: 'mrr', label: 'Monthly Recurring Revenue', value: 428900, change: 12.5, trend: 'up', format: 'currency' },
  { id: 'churn', label: 'Net Revenue Retention', value: 104.2, change: 2.1, trend: 'up', format: 'percentage' },
  { id: 'users', label: 'Daily Active Users', value: 18450, change: -4.3, trend: 'down', format: 'number' },
  { id: 'ltv', label: 'Avg. Customer LTV', value: 12400, change: 8.7, trend: 'up', format: 'currency' },
];

export const REVENUE_HISTORY: RevenueData[] = [
  { date: '2024-01', revenue: 320000, target: 300000 },
  { date: '2024-02', revenue: 345000, target: 310000 },
  { date: '2024-03', revenue: 330000, target: 320000 },
  { date: '2024-04', revenue: 380000, target: 330000 },
  { date: '2024-05', revenue: 410000, target: 340000 },
  { date: '2024-06', revenue: 428900, target: 350000 },
];

export const USAGE_BREAKDOWN: UsageData[] = [
  { category: 'Storage', value: 65 },
  { category: 'API Requests', value: 88 },
  { category: 'Compute', value: 42 },
  { category: 'Database', value: 76 },
];

export const RECENT_CUSTOMERS: Customer[] = [
  { id: '1', name: 'Acme Corp', plan: 'Enterprise', status: 'Active', mrr: 4500, joined: '2024-06-12' },
  { id: '2', name: 'Global Tech', plan: 'Enterprise', status: 'Active', mrr: 8200, joined: '2024-06-10' },
  { id: '3', name: 'Starlight SaaS', plan: 'Team', status: 'Trial', mrr: 299, joined: '2024-06-08' },
  { id: '4', name: 'Vertex Systems', plan: 'Pro', status: 'Active', mrr: 1200, joined: '2024-06-05' },
  { id: '5', name: 'Nebula Labs', plan: 'Pro', status: 'Churned', mrr: 0, joined: '2024-01-20' },
  { id: '6', name: 'Pulse Data', plan: 'Team', status: 'Active', mrr: 499, joined: '2024-06-01' },
];
