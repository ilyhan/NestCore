import { citizensRoute } from '@/pages/citizens';
import { dashboardRoute } from '@/pages/dashboard';
import { homeRoute } from '@/pages/home';
import { userRoute } from '@/pages/user';
import { MainLayout } from '@/shared/ui';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [homeRoute, dashboardRoute, citizensRoute, userRoute],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
