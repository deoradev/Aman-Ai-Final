import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';

/**
 * CalmNav — floating glass iOS dock (mobile).
 * Home · Talk · Today · Journey · Support · Language · SOS.
 * The four spaces, the language switcher and crisis help — one thumb away.
 */

const iconProps = {
  width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const, 'aria-hidden': true,
};

const Icons: Record<string, React.ReactNode> = {
  home: (<svg {...iconProps}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9.5 21v-6h5v6" /></svg>),
  talk: (<svg {...iconProps}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>),
  today: (<svg {...iconProps}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>),
  journey: (<svg {...iconProps}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>),
  support: (<svg {...iconProps}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>),
  globe: (<svg {...iconProps}><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>),
  shield: (<svg {...iconProps}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>),
};

const SPACES = [
  { to: '/', labelKey: 'nav.home', icon: 'home', aliases: ['/'] },
  { to: '/talk', labelKey: 'nav.talk', icon: 'talk', aliases: ['/talk', '/live-talk'] },
  { to: '/today', labelKey: 'nav.today', icon: 'today', aliases: ['/today', '/dashboard'] },
  { to: '/journey', labelKey: 'nav.journey', icon: 'journey', aliases: ['/journey', '/programs'] },
  { to: '/support', labelKey: 'nav.support', icon: 'support', aliases: ['/support', '/resources'] },
];

interface CalmNavProps {
  onOpenLanguage: () => void;
  onSOS: () => void;
}

const CalmNav: React.FC<CalmNavProps> = ({ onOpenLanguage, onSOS }) => {
  const { t, language } = useLocalization();
  const { pathname } = useLocation();
  const activeIndex = SPACES.findIndex((s) => s.aliases.includes(pathname));
  const langCode = (language || 'en').slice(0, 2).toUpperCase();

  const itemBase =
    'relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-[3.3rem] rounded-full text-[9px] font-extrabold tracking-wide transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400';

  return (
    <nav
      aria-label={t('nav.spaces')}
      className="fixed inset-x-0 bottom-0 z-40 lg:hidden px-2 pointer-events-none"
      style={{ paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom))' }}
    >
      <div className="aman-dock pointer-events-auto relative mx-auto max-w-md rounded-[2rem] px-1.5 py-1.5">
        {/* Sliding active pill (yellow → green Aman gradient) */}
        <span
          aria-hidden="true"
          className="aman-dock-pill"
          style={{
            opacity: activeIndex >= 0 ? 1 : 0,
            transform: `translateX(${Math.max(activeIndex, 0) * 100}%)`,
          }}
        />
        <div className="relative grid grid-cols-7">
          {SPACES.map((space, i) => (
            <NavLink
              key={space.to}
              to={space.to}
              aria-current={i === activeIndex ? 'page' : undefined}
              className={`${itemBase} ${
                i === activeIndex
                  ? 'text-amber-700 dark:text-amber-300'
                  : 'text-base-500 dark:text-base-400 active:text-base-800 dark:active:text-white'
              }`}
            >
              <span className={`aman-dock-icon ${i === activeIndex ? 'aman-dock-icon-active' : ''}`}>
                {Icons[space.icon]}
              </span>
              <span className="leading-none truncate max-w-full px-0.5">{t(space.labelKey)}</span>
              <span
                aria-hidden="true"
                className={`h-1 w-1 rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300 ${
                  i === activeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                }`}
              />
            </NavLink>
          ))}

          {/* Language switcher — in the dock, per Devanshu */}
          <button
            type="button"
            onClick={onOpenLanguage}
            aria-label={t('nav.choose_language')}
            className={`${itemBase} text-base-500 dark:text-base-400 active:text-base-800 dark:active:text-white`}
          >
            <span key={language} className="aman-dock-icon aman-globe">{Icons.globe}</span>
            <span className="leading-none">{langCode}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full opacity-0" />
          </button>

          {/* SOS — distinct amber/red shield, crisis help unchanged */}
          <button
            type="button"
            onClick={onSOS}
            aria-label={t('nav.sos_help')}
            className={`${itemBase} text-red-600 dark:text-red-400`}
          >
            <span className="aman-dock-sos">{Icons.shield}</span>
            <span className="leading-none font-black tracking-widest">SOS</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full opacity-0" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default CalmNav;
