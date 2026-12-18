import React, { ReactNode } from 'react';
import { useLocalization } from '../hooks/useLocalization';
const PageWrapper: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { language } = useLocalization();
    return <div key={language} className="aman-lang-enter">{children}</div>;
};
export default PageWrapper;
