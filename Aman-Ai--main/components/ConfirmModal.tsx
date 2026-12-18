import React from 'react';
import Logo from './Logo';
import ModalShell from './ModalShell';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  text: string;
  confirmText: string;
  cancelText: string;
  variant?: 'primary' | 'warning';
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, onClose, onConfirm, title, text, confirmText, cancelText, variant = 'primary' }) => {
  if (!isOpen) return null;

  const confirmButtonColor = variant === 'warning'
    ? 'bg-warning-500 hover:bg-warning-600'
    : 'bg-primary-500 hover:bg-primary-600';
  
  const titleColor = variant === 'warning'
    ? 'text-warning-500'
    : 'text-primary-500';

  return (
    <ModalShell onClose={onClose} role="alertdialog" labelledBy="confirm-dialog-title" zClass="z-[150]" panelClassName="bg-base-50 dark:bg-base-800 rounded-2xl shadow-soft-lg max-w-sm">
        <div className="p-6">
          <div className="flex justify-center mb-4"><Logo /></div>
          <h2 id="confirm-dialog-title" className={`text-xl font-bold ${titleColor} mb-4 text-center`}>{title}</h2>
          <p className="text-base-600 dark:text-base-300 mb-6 text-center">{text}</p>
          <div className="flex justify-end gap-4">
            <button onClick={onClose} className="px-4 py-2 bg-base-200 dark:bg-base-600 text-base-800 dark:text-base-200 rounded-lg hover:bg-base-300 dark:hover:bg-base-500 transition-colors">
              {cancelText}
            </button>
            <button onClick={onConfirm} className={`px-4 py-2 text-white font-semibold rounded-lg transition-colors ${confirmButtonColor}`}>
              {confirmText}
            </button>
          </div>
        </div>
    </ModalShell>
  );
};

export default ConfirmModal;
