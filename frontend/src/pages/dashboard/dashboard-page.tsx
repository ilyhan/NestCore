import { PageLayout } from '@/shared/ui';
import { AgeChart, CityChart, General } from './ui';
import css from './styles.module.scss';

export const DashboardPage = () => {
  return (
    <PageLayout header="Общие сведения">
      <div className={css.dashboard}>
        <General />
        <CityChart />
        <AgeChart />
      </div>
    </PageLayout>
  );
};
