import { PageLayout } from '@/shared/ui';
import { useParams } from 'react-router-dom';
import { Header, Tabs } from './ui';
import css from './styles.module.scss';
import { useGetCitizenById } from '@/shared/api';

export const UserPage = () => {
  const { citizenId } = useParams();

  const { data } = useGetCitizenById(citizenId);

  if (!data || !citizenId) {
    return 'Загрузка...';
  }

  return (
    <PageLayout header="Карточка гражданина" className={css.wrapper}>
      <Header {...data.general}>User</Header>
      <Tabs id={citizenId} {...data} />
    </PageLayout>
  );
};
