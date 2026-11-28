import type { IconProps } from '../../types';

export const ArrowIcon = ({
  width = 18,
  height = 18,
  currentColor = 'currentColor',
  ...props
}: IconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6.5 4L11.5 9L6.5 14"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={currentColor}
      />
    </svg>
  );
};
