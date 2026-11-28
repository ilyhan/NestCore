import type { IconProps } from '../../types';

export const CloseIcon = ({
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
        d="M15 3L3 15M3 3L15 15"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={currentColor}
      />
    </svg>
  );
};
