import { Typo } from '@/shared/ui';
import { Card } from '../card';
import css from './styles.module.scss';
import type { CSSProperties } from 'react';

const cityGroups = [
  { label: 'Москва', count: 28400 },
  { label: 'Санкт-Петербург', count: 18750 },
  { label: 'Екатеринбург', count: 12300 },
  { label: 'Казань', count: 9600 },
  { label: 'Воронеж', count: 7200 },
];

export const CityChart = () => {
  const sortCityGroups = cityGroups.sort(
    (c1, c2) => c2.count - c1.count,
  );
  const maxCount = cityGroups[0].count;

  return (
    <Card title="Распределение по городам">
      <ul className={css.chart}>
        {sortCityGroups.map((city) => (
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
