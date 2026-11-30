import { Typo } from '@/shared/ui';
import { Card } from '../card';
import css from './styles.module.scss';

export const General = () => {
  return (
    <div className={css.general}>
      <Card title="Всего граждан">
        <Typo design="Heading_M">123303</Typo>
      </Card>
      <Card title="Мужчин">
        <Typo design="Heading_M">89778</Typo>
      </Card>
      <Card title="Женщин">
        <Typo design="Heading_M">34456</Typo>
      </Card>
      <Card title="С паспортными данными">
        <Typo design="Heading_M">1296</Typo>
      </Card>
    </div>
  );
};
