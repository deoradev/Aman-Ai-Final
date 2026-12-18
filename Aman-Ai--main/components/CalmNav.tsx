import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';

/**
 * CalmNav — the four spaces, always one thumb away (Phase 2).
 * Talk · Today · Journey · Support. Nothing else competes for attention.
 */
const SPACES = [
  { to: '/talk', labelKey: 'nav.talk', icon: '◐' },
  { to: '/today', labelKey: 'nav.today', icon: '☀' },
  { to: '/journey', labelKey: 'nav.journey', icon: '↗' },
  { to: '/support', labelKey: 'nav.support', icon: '♥' },
];

const CalmNav: React.FC = () => { const { t } = useLocalization(); return (
  <nav
    aria-label={t('nav.spaces')}
    className="fixed bottom-0 inset-x-0 z-40 lg:hidden glass-nav pb-[env(safe-area-inset-bottom)]"
  >
    <div className="grid grid-cols-4 max-w-md mx-auto">
      {SPACES.map((space) => (
        <NavLink
          key={space.to}
          to={space.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold tracking-wide transition-colors ${
              isActive
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-base-500 dark:text-base-400'
            }`
          }
        >
          <span className="text-lg leading-none" aria-hidden="true">
            {space.icon}
          </span>
          {t(space.labelKey)}
        </NavLink>
      ))}
    </div>
  </nav>
 ); };

export default CalmNav;
