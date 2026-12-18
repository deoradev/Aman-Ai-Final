
import React, { memo } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Logo: React.FC<{ size?: 'normal' | 'large' }> = ({ size = 'normal' }) => {
  const { t } = useLocalization();
  const sizeClass = size === 'large' ? 'h-32 w-auto' : 'h-10 w-auto';
  return (
    <div className="flex items-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${sizeClass} text-primary-500 dark:text-primary-400`}
        aria-label={t('common.logo_alt')}
      >
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z M12 7 L 8 11 L 10 16 L 12 14 L 14 16 L 16 11 Z" />
      </svg>
    </div>
  );
};

export default memo(Logo);
