import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';

/** Page transition + scroll reset: every new page starts at the top. */
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const { language } = useLocalization();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div key={`${pathname}-${language}`} className="aman-lang-enter aman-page flex flex-grow flex-col">
      {children}
    </div>
  );
};

export default PageWrapper;
