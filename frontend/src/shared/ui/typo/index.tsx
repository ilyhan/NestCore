import css from './styles.module.scss';
import React, { type CSSProperties, type ReactNode } from 'react';
import clsx from 'clsx';

type TypoTag = 'h1' | 'h2' | 'h3' | 'p' | 'span';
type TextType =
  | 'Heading_M'
  | 'Heading_S'
  | 'Text_M'
  | 'Text_S'
  | 'Text_XS';

const CLASS_LIST: { [key in TextType]: string } = {
  Heading_M: css.heading_m,
  Heading_S: css.heading_s,
  Text_M: css.text_m,
  Text_S: css.text_s,
  Text_XS: css.text_xs,
};

type TypoProps = {
  children: ReactNode;
  as?: TypoTag;
  design?: TextType;
  className?: string;
  style?: CSSProperties;
};

export const Typo = ({
  children,
  as,
  design,
  className,
  style,
}: TypoProps) => {
  const tag = as ?? 'span';

  return React.createElement(
    tag,
    {
      className: clsx(className, CLASS_LIST[design ?? 'Text_M']),
      style,
    },
    children,
  );
};
