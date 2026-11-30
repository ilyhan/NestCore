import { Typo } from '@/shared/ui';
import { Card } from '../card';
import type { CommonStatistics } from '@/shared/types';
import css from './styles.module.scss';

type GeneralProps = {
  statistics: CommonStatistics;
};

export const General = ({ statistics }: GeneralProps) => {
  const { total, men, women, withPassport } = statistics;

  return (
    <div className={css.general}>
      <Card title="Всего граждан">
        <Typo design="Heading_M">{total}</Typo>
      </Card>
      <Card title="Мужчин">
        <Typo design="Heading_M">{men}</Typo>
      </Card>
      <Card title="Женщин">
        <Typo design="Heading_M">{women}</Typo>
      </Card>
      <Card title="С паспортными данными">
        <Typo design="Heading_M">{withPassport}</Typo>
      </Card>
    </div>
  );
};
