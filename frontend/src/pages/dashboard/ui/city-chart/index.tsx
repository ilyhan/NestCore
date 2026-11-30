import { Typo } from '@/shared/ui';
import { Card } from '../card';
import css from './styles.module.scss';
import type { CSSProperties } from 'react';
import type { StatisticsResponse } from '@/shared/types';

type CityChartProps = {
  cities: StatisticsResponse['cities'];
};

export const CityChart = ({ cities }: CityChartProps) => {
  const maxCount = cities[0].count;

  return (
    <Card title="Распределение по городам">
      <ul className={css.chart}>
        {cities.map((city) => (
          <li key={city.label} className={css.chart__item}>
            <div className={css.chart__title}>
              <Typo design="Text_S">{city.label}</Typo>
              <Typo design="Text_S">{city.count}</Typo>
            </div>
            <div
              className={css.chart__value}
              style={
                {
                  '--width-percent': city.count / maxCount,
                } as CSSProperties
              }
            ></div>
          </li>
        ))}
      </ul>
    </Card>
  );
};
