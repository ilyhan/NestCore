import { type ReactNode } from 'react';
import css from './styles.module.scss';
import { Typo } from '../../typo';

type PageLayoutProps = {
  children: ReactNode;
  header?: string;
};

export const PageLayout = ({ children, header }: PageLayoutProps) => {
  return (
    <div className={css.layout}>
      {header && (
        <div className={css.header}>
          <Typo as="h1" design="Heading_S">
            {header}
          </Typo>
        </div>
      )}

      <div className={css.content}>{children}</div>
    </div>
  );
};
