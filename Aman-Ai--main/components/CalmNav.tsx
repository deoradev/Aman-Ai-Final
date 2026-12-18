import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * CalmNav — the four spaces, always one thumb away (Phase 2).
 * Talk · Today · Journey · Support. Nothing else competes for attention.
 */
const SPACES = [
  { to: '/talk', label: 'Talk', icon: '◐' },
  { to: '/today', label: 'Today', icon: '☀' },
  { to: '/journey', label: 'Journey', icon: '↗' },
  { to: '/support', label: 'Support', icon: '♥' },
];

const CalmNav: React.FC = () => (
  <nav
    aria-label="Aman spaces"
    className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-base-50/85 dark:bg-base-950/85 backdrop-blur-2xl border-t border-base-200/60 dark:border-base-800/60 pb-[env(safe-area-inset-bottom)]"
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
          {space.label}
        </NavLink>
      ))}
    </div>
  </nav>
);

export default CalmNav;
