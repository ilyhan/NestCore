import { type ReactNode } from 'react';
import css from './styles.module.scss';
import { Typo } from '../../typo';
import clsx from 'clsx';

type PageLayoutProps = {
  children: ReactNode;
  header?: string;
  className?: string;
};

export const PageLayout = ({
  children,
  header,
  className,
}: PageLayoutProps) => {
  return (
    <div className={css.layout}>
      {header && (
        <div className={css.header}>
          <Typo as="h1" design="Heading_S">
            {header}
          </Typo>
        </div>
      )}

      <div className={clsx(css.content, className)}>{children}</div>
    </div>
  );
};
