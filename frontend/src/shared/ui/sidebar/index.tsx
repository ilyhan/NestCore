import { useLocation } from 'react-router-dom';
import { Button } from '../button';
import { Typo } from '../typo';
import { linkButton } from './lib';
import css from './styles.module.scss';

export const Sidebar = () => {
  const location = useLocation();
  const currentRoute = location.pathname;

  return (
    <aside className={css.sidebar}>
      <Typo design="Heading_M" className={css.title}>
        Nest Core
      </Typo>

      <nav>
        <ul className={css.nav}>
          {linkButton.map(({ title, link }) => (
            <li key={title}>
              <Button
                link={link}
                mode={link == currentRoute ? 'blue' : 'transparent'}
                className={css.button}
              >
                {title}
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
