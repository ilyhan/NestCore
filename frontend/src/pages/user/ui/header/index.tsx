import { Typo } from '@/shared/ui';
import css from './styles.module.scss';

type HeaderProps = {
  id: number | string;
  firstName: string;
  lastName: string;
  middleName?: string;
};

export const Header = ({
  id,
  firstName,
  lastName,
  middleName,
}: HeaderProps) => {
  const initials = lastName.slice(0, 1) + firstName.slice(0, 1);

  return (
    <div className={css.header}>
      <div className={css.header__avatar}>
        <Typo design="Heading_M">{initials}</Typo>
      </div>

      <div className={css.header__content}>
        <Typo design="Text_M" style={{ fontWeight: 700 }}>
          {lastName + ' ' + firstName + ' ' + middleName || ''}
        </Typo>
        <Typo design="Text_S">ID: {id}</Typo>
      </div>
    </div>
  );
};
