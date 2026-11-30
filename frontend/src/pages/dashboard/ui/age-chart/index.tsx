import { Typo } from '@/shared/ui';
import { Card } from '../card';
import css from './styles.module.scss';
import type { CSSProperties } from 'react';
import type { StatisticsResponse } from '@/shared/types';

type AgeChartProps = {
  ages: StatisticsResponse['age'];
};

export const AgeChart = ({ ages }: AgeChartProps) => {
  const maxCount = Math.max(...ages.map((ag) => ag.count));

  return (
    <Card title="Распределение по возрасту">
      <ul className={css.chart}>
        {ages.map((ag) => (
          <li key={ag.label} className={css.chart__item}>
            <div
              className={css.chart__candlestick}
              title={`Количество: ${ag.count}`}
              style={
                {
                  '--height-persent': ag.count / maxCount,
                } as CSSProperties
              }
            ></div>
            <Typo design="Text_S">{ag.label}</Typo>
          </li>
        ))}
      </ul>
    </Card>
  );
};
