import { PageLayout, Typo } from '@/shared/ui';
import { AgeChart, CityChart, General } from './ui';
import css from './styles.module.scss';
import { useGetStatistics } from '@/shared/api';

export const DashboardPage = () => {
  const { data, isLoading, isError } = useGetStatistics();

  return (
    <PageLayout header="Общие сведения">
      {data ? (
        <div className={css.dashboard}>
          <General statistics={data.common} />
          <CityChart cities={data.cities} />
          <AgeChart ages={data.age} />
        </div>
      ) : isError ? (
        <Typo design="Text_M">Не удалось загрузить статистику</Typo>
      ) : isLoading ? (
        <Typo design="Text_M">Загрузка...</Typo>
      ) : null}
    </PageLayout>
  );
};
