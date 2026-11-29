import { PageLayout } from '@/shared/ui';
import { useParams } from 'react-router-dom';
import { citizens } from '@/shared/mock/citizens';
import { Header } from './ui/header';
import { Tabs } from './ui/tabs';
import css from './styles.module.scss';

export const UserPage = () => {
  const { citizenId } = useParams();

  const user = citizens.find((c) => c.general.id == citizenId);

  if (!user) {
    return null;
  }

  return (
    <PageLayout header="Карточка гражданина" className={css.wrapper}>
      <Header {...user.general}>User</Header>
      <Tabs {...user} />
    </PageLayout>
  );
};
