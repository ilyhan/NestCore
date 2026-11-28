import { Routes } from '@/shared/lib/constans.ts';
import type { RouteObject } from 'react-router-dom';

export const citizensRoute: RouteObject = {
  path: Routes.CITIZENS,
  lazy: async () => {
    const module = await import('./citizens-page.tsx');

    return { Component: module.CitizensPage };
  },
};
