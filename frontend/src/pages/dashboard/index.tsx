import { Routes } from '@/shared/lib/constans.ts';
import type { RouteObject } from 'react-router-dom';

export const dashboardRoute: RouteObject = {
  path: Routes.DASHBOARD,
  lazy: async () => {
    const module = await import('./dashboard-page.tsx');

    return { Component: module.DashboardPage };
  },
};
