import { Button } from '@/shared/ui';
import css from './styles.module.scss';
import { useState } from 'react';
import { GeneralInfo } from './general-info';
import type { Citizens } from '@/shared/types';
import { Documents } from './documents';
import { Contacts } from './contacts';

const tabsData = [
  {
    label: 'Главная',
    Component: GeneralInfo,
  },
  {
    label: 'Документы',
    Component: Documents,
  },
  {
    label: 'Контакты',
    Component: Contacts,
  },
];

type TabsProps = Citizens & {
  id: string;
};

export const Tabs = ({ id, ...user }: TabsProps) => {
  const [selectedTab, setSelectedTab] = useState(tabsData[0].label);
  const ActiveTab =
    tabsData.find((t) => t.label === selectedTab) ?? tabsData[0];

  return (
    <div className={css.wrapper}>
      <div className={css.tabs}>
        <ul className={css.tabs__list}>
          {tabsData.map(({ label }) => (
            <li key={label}>
              <Button
                mode={label == selectedTab ? 'gray' : 'transparent'}
                className={css.tabs__btn}
                onClick={() => setSelectedTab(label)}
              >
                {label}
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <div className={css.tabs__content}>
        <ActiveTab.Component id={id} {...user} />
      </div>
    </div>
  );
};
