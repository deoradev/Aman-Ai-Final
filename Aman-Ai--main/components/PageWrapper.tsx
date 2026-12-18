import React from 'react';
import { useLocation } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';

/** Page transition: replays classy enter motion on route AND language change. */
const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { language } = useLocalization();
  return (
    <div key={`${pathname}-${language}`} className="aman-lang-enter aman-page flex flex-grow flex-col">
      {children}
    </div>
  );
};

export default PageWrapper;
