import { Routes } from '@/shared/lib/constans.ts';
import type { RouteObject } from 'react-router-dom';

export const userRoute: RouteObject = {
  path: Routes.INFO_CITIZENS,
  lazy: async () => {
    const module = await import('./user-page.tsx');

    return { Component: module.UserPage };
  },
};
