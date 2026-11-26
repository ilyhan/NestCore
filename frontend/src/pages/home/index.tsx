import { Routes } from '@/shared/lib/constans';
import { Navigate, type RouteObject } from 'react-router-dom';

export const homeRoute: RouteObject = {
  path: Routes.HOME,
  element: <Navigate to={Routes.DASHBOARD} replace />,
};
