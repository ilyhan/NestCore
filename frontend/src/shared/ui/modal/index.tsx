import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import css from './style.module.scss';

interface IModalProps {
  isOpen: boolean;
  children: ReactNode;
  onClose: () => void;
}

export const Modal = ({ isOpen, children, onClose }: IModalProps) => {
  if (!isOpen) return null;

  return createPortal(
    <div className={css.overlay} onMouseDown={onClose}>
      <div
        className={css.content}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.getElementById('root')!,
  );
};
