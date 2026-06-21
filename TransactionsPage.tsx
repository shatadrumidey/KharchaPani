import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import {
  DashboardSummary,
  CategoryBreakdown,
  BalancePoint,
  IncomeExpensePoint,
  ForecastResult,
  ViewMode,
  Granularity,
} from '../types';

interface DashboardStore {
  summary: DashboardSummary | null;
  breakdown: CategoryBreakdown[];
  balanceTrend: BalancePoint[];
  incomeVsExpense: IncomeExpensePoint[];
  forecast: ForecastResult | null;
  period: string;
  viewMode: ViewMode;
  granularity: Granularity;
  isLoading: boolean;
  setPeriod: (p: string) => void;
  setViewMode: (v: ViewMode) => void;
  setGranularity: (g: Granularity) => void;
  fetchDashboard: () => Promise<void>;
  fetchForecast: () => Promise<void>;
}

function getPeriod() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  summary: null,
  breakdown: [],
  balanceTrend: [],
  incomeVsExpense: [],
  forecast: null,
  period: getPeriod(),
  viewMode: 'category',
  granularity: 'monthly',
  isLoading: false,

  setPeriod: (p) => set({ period: p }),
  setViewMode: (v) => set({ viewMode: v }),
  setGranularity: (g) => set({ granularity: g }),

  fetchDashboard: async () => {
    set({ isLoading: true });
    const { period, viewMode, granularity } = get();
    try {
      const [summary, breakdown, trend, ive] = await Promise.all([
        invoke<DashboardSummary>('get_dashboard', { period }),
        invoke<CategoryBreakdown[]>('get_category_breakdown_cmd', {
          period,
          viewMode,
        }),
        invoke<BalancePoint[]>('get_balance_trend_cmd', {
          start: period + '-01',
          end: period + '-31',
        }),
        invoke<IncomeExpensePoint[]>('get_income_vs_expense_cmd', {
          granularity,
          start: period + '-01',
          end: period + '-31',
        }),
      ]);
      set({ summary, breakdown, balanceTrend: trend, incomeVsExpense: ive });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchForecast: async () => {
    const forecast = await invoke<ForecastResult>('get_forecast');
    set({ forecast });
  },
}));
