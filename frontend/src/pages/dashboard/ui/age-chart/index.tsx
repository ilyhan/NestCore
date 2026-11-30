import { Typo } from '@/shared/ui';
import { Card } from '../card';
import css from './styles.module.scss';
import type { CSSProperties } from 'react';

const ageGroups = [
  { label: '0–17', count: 14000 },
  { label: '18–24', count: 9500 },
  { label: '25–34', count: 19000 },
  { label: '35–44', count: 22500 },
  { label: '45–54', count: 16000 },
  { label: '55–64', count: 11000 },
  { label: '65+', count: 8000 },
];

export const AgeChart = () => {
  const maxCount = Math.max(...ageGroups.map((ag) => ag.count));

  return (
    <Card title="Распределение по возрасту">
      <ul className={css.chart}>
        {ageGroups.map((ag) => (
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
