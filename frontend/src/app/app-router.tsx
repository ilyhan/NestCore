import { citizensRoute } from '@/pages/citizens';
import { dashboardRoute } from '@/pages/dashboard';
import { homeRoute } from '@/pages/home';
import { MainLayout } from '@/shared/ui';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [homeRoute, dashboardRoute, citizensRoute],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
