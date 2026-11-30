import type { ReactNode } from 'react';
import css from './styles.module.scss';
import { Typo } from '@/shared/ui';

type CardProps = {
  title: string;
  children: ReactNode;
};

export const Card = ({ title, children }: CardProps) => {
  return (
    <div className={css.card}>
      <Typo design="Text_M" className={css.card__title}>
        {title}
      </Typo>
      {children}
    </div>
  );
};
