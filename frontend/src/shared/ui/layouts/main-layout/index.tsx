import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../sidebar';
import css from './styles.module.scss';

export const MainLayout = () => {
  return (
    <div className={css.layout}>
      <div className={css.content}>
        <Sidebar />
        <main className={css.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
