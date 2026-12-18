import React, { useState, useRef, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import { useLocalization } from '../hooks/useLocalization';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useConnectivity } from '../hooks/useConnectivity';
import { ALL_LANGUAGES } from '../constants';
import { getUserName, calculateJournalStreak } from '../utils';
import { safeParse } from '../safeParse';
import { JournalEntry } from '../types';
import LanguageModal from './LanguageModal';
import { createPortal } from 'react-dom';

interface NavItem {
    to?: string;
    text: string;
    children?: NavItem[];
}

const Dropdown: React.FC<{ item: NavItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);
    const node = useRef<HTMLDivElement>(null);

    const handleClickOutside = (e: MouseEvent) => {
        if (node.current?.contains(e.target as Node)) {
            return;
        }
        setIsOpen(false);
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="relative" ref={node}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] transition-all text-base-700 dark:text-base-300 hover:bg-base-100/50 dark:hover:bg-base-700/50 flex items-center"
            >
                {item.text}
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 ml-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
            {isOpen && (
                <div className="absolute right-0 mt-4 w-56 bg-white/95 dark:bg-base-800/95 backdrop-blur-3xl rounded-[1.5rem] shadow-2xl py-3 border border-white/20 dark:border-base-700/30 z-50 animate-enter">
                    {item.children?.map(child => (
                        <NavLink
                            key={child.to}
                            to={child.to!}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `block px-6 py-3 text-sm font-semibold transition-all ${
                                  isActive ? 'text-primary-500 bg-primary-500/5' : 'text-base-600 dark:text-base-400 hover:text-primary-500'
                                }`
                            }
                        >
                            {child.text}
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    )
}

/** Shield theme toggle: yellow shield by day, green shield by night (original Aman palette). */
const ShieldThemeToggle: React.FC<{ theme: string; onToggle: () => void; className?: string }> = ({ theme, onToggle, className = '' }) => {
  const { t } = useLocalization();
  const dark = theme !== 'light';
  return (
    <button
      onClick={onToggle}
      aria-label={dark ? t('common.switch_light') : t('common.switch_dark')}
      title={dark ? t('common.switch_light') : t('common.switch_dark')}
      className={`glass rounded-2xl p-2 cursor-pointer active:scale-90 hover:scale-105 ${className}`}
      style={{ transition: 'transform .45s cubic-bezier(0.22,1.2,0.36,1), background .6s ease, box-shadow .6s ease' }}
    >
      <svg className="h-6 w-6" viewBox="0 0 24 24" aria-hidden="true"
        style={{ transition: 'transform .6s cubic-bezier(0.22,1.2,0.36,1), filter .6s ease', transform: dark ? 'rotate(-8deg) scale(1.04)' : 'rotate(0deg) scale(1)', filter: dark ? 'drop-shadow(0 2px 8px rgba(16,185,129,.55))' : 'drop-shadow(0 2px 8px rgba(245,158,11,.55))' }}>
        <defs>
          <linearGradient id="aman-shield-day" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde68a" /><stop offset="55%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="aman-shield-night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" /><stop offset="55%" stopColor="#10b981" /><stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        <path d="M12 2.2 4.5 5v6.2c0 4.9 3.2 8.4 7.5 10.6 4.3-2.2 7.5-5.7 7.5-10.6V5L12 2.2z"
          fill={dark ? 'url(#aman-shield-night)' : 'url(#aman-shield-day)'}
          stroke="rgba(255,255,255,.75)" strokeWidth="1.1" style={{ transition: 'fill .6s ease' }} />
        {dark
          ? <path d="M15.6 8.2a3.4 3.4 0 1 0 1.5 4.6 4.1 4.1 0 0 1-1.5-4.6z" fill="#ecfdf5" />
          : <circle cx="12" cy="10.6" r="2.7" fill="#fffbeb" />}
      </svg>
    </button>
  );
};

const Header: React.FC = () => {
  const { t, isTranslating, language, setLanguage } = useLocalization();
  const { currentUser, getScopedKey } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { isOnline } = useConnectivity();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [streak, setStreak] = useState(0);

  // Language Dropdown and Modal Custom States
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [showFullLanguageModal, setShowFullLanguageModal] = useState(false);
  const langDropdownNode = useRef<HTMLDivElement>(null);

  const handleLangOutsideClick = (e: MouseEvent) => {
    if (langDropdownNode.current?.contains(e.target as Node)) {
      return;
    }
    setIsLangDropdownOpen(false);
  };

  useEffect(() => {
    if (isLangDropdownOpen) {
      document.addEventListener("mousedown", handleLangOutsideClick);
    } else {
      document.removeEventListener("mousedown", handleLangOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleLangOutsideClick);
    };
  }, [isLangDropdownOpen]);

  // Featured Languages for India & global audience
  const FEATURED_LANGUAGES = useMemo(() => [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'es', name: 'Español' },
    { code: 'ur', name: 'اردو' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ' },
    { code: 'mr', name: 'मराठी' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'മലയാളം' }
  ], []);

  const currentLangObject = useMemo(() => {
    return ALL_LANGUAGES.find(l => l.code === language) || { code: language, name: language };
  }, [language]);

  useEffect(() => {
    if (currentUser) {
        const journals: JournalEntry[] = safeParse(localStorage.getItem(getScopedKey('journal-entries')), []);
        setStreak(calculateJournalStreak(journals));
    }
  }, [currentUser, getScopedKey]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);
  
  const targetLanguageName = useMemo(() => {
    return ALL_LANGUAGES.find(l => l.code === language)?.name || language;
  }, [language]);

  // Four calm spaces (Phase 2). Everything else lives one level down,
  // grouped by the space it belongs to — never competing in the top bar.
  const navLinks: NavItem[] = [
    { to: '/talk', text: t('nav.talk') },
    { to: '/today', text: t('nav.today') },
    {
      text: t('nav.journey'),
      children: [
        { to: '/journey', text: t('nav.programs') },
        { to: '/analytics', text: t('nav.analytics') },
        { to: '/toolkit', text: t('nav.toolkit') },
        { to: '/conversation-practice', text: t('nav.conversation_practice') },
        { to: '/prevention-plan', text: t('nav.prevention_plan') },
      ],
    },
    {
      text: t('nav.support'),
      children: [
        { to: '/support', text: t('nav.resources') },
        { to: '/community', text: t('nav.community_wall') },
        { to: '/group-session', text: t('nav.group_session') },
        { to: '/sober-circle', text: t('nav.sober_circle') },
        { to: '/contact', text: t('nav.contact') },
      ],
    },
    {
      text: t('nav.about_us_group'),
      children: [
        { to: '/about', text: t('nav.about') },
        { to: '/our-approach', text: t('nav.our_approach') },
        { to: '/policies', text: t('nav.policies_legal') },
      ],
    },
  ];

  return (
    <>
    <header className="bg-[#fbf7ee]/75 dark:bg-[#07050f]/75 backdrop-blur-3xl shadow-soft sticky top-0 z-40 border-b border-amber-600/10 dark:border-purple-300/15 h-20">
      {isTranslating && (
        <div className="absolute top-full left-0 w-full bg-primary-500 text-white text-[9px] font-black py-1 px-4 text-center z-30 uppercase tracking-[0.4em] shadow-lg animate-pulse">
          {t('nav.translating', { lang: targetLanguageName })}
        </div>
      )}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center gap-8">
            <NavLink to="/" className="hover:scale-105 transition-transform"><Logo /></NavLink>
            
            {/* No streak pressure (Phase 2): recovery is not a scoreboard. */}

            {!isOnline && (
                <span className="flex items-center gap-2 px-3 py-1 bg-warning-500 text-white text-[9px] font-black rounded-full uppercase tracking-widest shadow-lg animate-pulse">
                    {t('offline.indicator')}
                </span>
            )}
          </div>

          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map(link => (
              link.children ? <Dropdown key={link.text} item={link} /> :
              <NavLink
                key={link.to}
                to={link.to!}
                className={({ isActive }) => `px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] transition-all ${isActive ? 'text-primary-600 dark:text-fuchsia-300 bg-primary-500/10 dark:bg-fuchsia-500/15' : 'text-base-700 dark:text-purple-100/70 hover:text-primary-600 dark:hover:text-fuchsia-300'}`}
              >
                {link.text}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            {/* Elegant Language Selector Dropdown */}
            <div className="relative" ref={langDropdownNode}>
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="aman-lang-pill flex items-center gap-2 pl-3.5 pr-4 py-2 rounded-full border border-base-200 dark:border-base-800 bg-base-100/50 dark:bg-base-800/50 text-base-800 dark:text-base-100 shadow-soft hover:border-primary-500/50 hover:bg-base-100 dark:hover:bg-base-800 transition-all duration-300 group cursor-pointer"
                aria-label={t('nav.select_language')}
              >
                <span key={language} className="aman-globe text-base inline-block">🌐</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-base-700 dark:text-base-300">
                  {currentLangObject.name}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-3 w-3 text-base-400 dark:text-base-500 transition-transform duration-300 ${isLangDropdownOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white/95 dark:bg-base-900/95 backdrop-blur-3xl rounded-[2rem] shadow-2xl p-5 border border-base-100 dark:border-base-800 z-50 aman-lang-panel">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-base-100 dark:border-base-800/50">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-500">{t('nav.choose_language')}</p>
                    <span className="text-[9px] px-2 py-0.5 bg-primary-500/10 text-primary-500 rounded-full font-black uppercase tracking-widest">
                      {currentLangObject.code}
                    </span>
                  </div>

                  {/* Highlighting Indian & Featured Languages */}
                  <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                    {FEATURED_LANGUAGES.map((lang) => {
                      const isSelected = language === lang.code;
                      return (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setLanguage(lang.code);
                            setIsLangDropdownOpen(false);
                          }}
                          className={`w-full text-left py-2.5 px-3 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                              : 'text-base-700 dark:text-base-300 hover:bg-base-100 dark:hover:bg-base-800'
                          }`}
                        >
                          <span>{lang.name}</span>
                          {isSelected && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 aman-check" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Trigger Full Language Modal for other languages */}
                  <div className="mt-4 pt-3 border-t border-base-100 dark:border-base-800/50">
                    <button
                      onClick={() => {
                        setIsLangDropdownOpen(false);
                        setShowFullLanguageModal(true);
                      }}
                      className="w-full text-center py-2.5 px-4 bg-base-100 dark:bg-base-800 text-primary-500 hover:text-primary-600 hover:bg-primary-500/5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 border border-base-200/50 dark:border-base-700/50 cursor-pointer"
                    >
                      <span>🔍 {t('nav.search_languages')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <NavLink
                to="/profile"
                className={({ isActive }) => `flex items-center gap-3 pl-3 pr-6 py-2 rounded-full border border-base-200 dark:border-base-800 transition-all hover:border-primary-500 ${isActive ? 'bg-primary-500 text-white border-primary-500 shadow-xl shadow-primary-500/30' : 'bg-base-100/50 dark:bg-base-800/50 text-base-800 dark:text-base-100 shadow-soft'}`}
            >
              <div className="w-6 h-6 rounded-full bg-base-200 dark:bg-base-700 flex items-center justify-center overflow-hidden border border-black/5">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest truncate max-w-[120px]">{currentUser ? getUserName(currentUser, t('common.user')) : t('nav.login')}</span>
            </NavLink>
            
            <ShieldThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>

          <div className="lg:hidden flex items-center gap-3">
             {/* Mobile quick-access language selector icon */}
             <button 
                onClick={() => setShowFullLanguageModal(true)} 
                className="p-2 rounded-xl bg-base-100 dark:bg-base-800 text-base-600 dark:text-base-400 flex items-center justify-center gap-1.5 cursor-pointer border border-base-200/50 dark:border-base-700/50"
                aria-label={t('nav.select_language')}
             >
                <span key={language} className="aman-globe text-base inline-block">🌐</span>
                <span className="text-[10px] font-black uppercase tracking-widest">{currentLangObject.code}</span>
             </button>

             <ShieldThemeToggle theme={theme} onToggle={toggleTheme} />
             <button aria-label={t('nav.open_menu')} onClick={() => setMobileMenuOpen(true)} className="p-2 text-base-950 dark:text-white cursor-pointer">
               <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
             </button>
          </div>
        </div>
      </div>
    </header>

    {/* Mobile Sidebar Overlay */}
    {isMobileMenuOpen && createPortal(
      <div className="fixed inset-0 z-[999] lg:hidden" role="dialog" aria-modal="true">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-base-950/40 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
        
        {/* Menu Content */}
        <div className="absolute inset-x-0 top-0 bg-white dark:bg-base-950 shadow-2xl rounded-b-[3rem] overflow-hidden animate-slide-down border-b border-primary-500/20">
          <div className="relative pt-6 px-4 pb-12 max-h-[90vh] overflow-y-auto text-center">
            <div className="flex justify-between items-center mb-8 px-2">
              <Logo />
              <button 
                onClick={() => setMobileMenuOpen(false)} 
                className="p-3 rounded-full bg-base-100 dark:bg-base-800 text-base-800 dark:text-white active:scale-90 transition-transform cursor-pointer"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <nav className="flex flex-col gap-2">
                {navLinks.flatMap(link =>
                    link.children ? [
                        <p key={link.text} className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-500 mb-2 mt-6 px-4 opacity-70">{link.text}</p>,
                        ...link.children.map(child => (
                            <NavLink 
                                key={child.to} 
                                to={child.to!} 
                                onClick={() => setMobileMenuOpen(false)} 
                                className={({isActive}) => `px-4 py-3 text-2xl font-black tracking-tighter transition-all rounded-2xl ${isActive ? 'text-primary-600 dark:text-base-950 bg-primary-500/10 dark:bg-primary-400' : 'text-base-900 dark:text-base-100 hover:bg-base-50 dark:hover:bg-base-900'}`}
                            >
                                {child.text}
                            </NavLink>
                        ))
                    ] : [
                        <NavLink 
                            key={link.to} 
                            to={link.to!} 
                            onClick={() => setMobileMenuOpen(false)} 
                            className={({isActive}) => `px-4 py-3 text-2xl font-black tracking-tighter transition-all rounded-2xl ${isActive ? 'text-primary-600 dark:text-base-950 bg-primary-500/10 dark:bg-primary-400' : 'text-base-900 dark:text-base-100 hover:bg-base-50 dark:hover:bg-base-900'}`}
                        >
                            {link.text}
                        </NavLink>
                    ]
                )}
            </nav>

            {/* Mobile Sidebar Language Selection Showcase */}
            <div className="mt-8 pt-8 border-t border-base-100 dark:border-base-800 text-left">
              <div className="flex items-center gap-2 mb-4 px-2">
                <span className="text-lg">🌐</span>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">{t('nav.choose_language')}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 px-1">
                {FEATURED_LANGUAGES.map((lang) => {
                  const isSelected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setMobileMenuOpen(false);
                      }}
                      className={`py-3 px-4 rounded-2xl text-xs font-semibold transition-all duration-200 flex items-center justify-between border cursor-pointer ${
                        isSelected
                          ? 'bg-primary-500 text-white border-primary-500 shadow-md shadow-primary-500/20'
                          : 'text-base-800 dark:text-base-200 bg-base-50 dark:bg-base-900 border-base-200/50 dark:border-base-800/50 hover:bg-base-100 dark:hover:bg-base-800'
                      }`}
                    >
                      <span>{lang.name}</span>
                      {isSelected && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  );
                })}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowFullLanguageModal(true);
                  }}
                  className="col-span-2 py-3 px-4 text-center bg-base-100 dark:bg-base-800 text-primary-500 hover:text-primary-600 hover:bg-primary-500/5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 border border-dashed border-primary-500/30 cursor-pointer"
                >
                  <span>🔍 {t('nav.search_languages')}</span>
                </button>
              </div>
            </div>
            
            <div className="mt-10 pt-8 border-t border-base-100 dark:border-base-800">
                <NavLink 
                    to="/profile" 
                    onClick={() => setMobileMenuOpen(false)} 
                    className="flex items-center justify-between p-6 bg-primary-500 rounded-3xl text-white shadow-xl shadow-primary-500/20 active:scale-95 transition-transform"
                >
                    <div className="text-left">
                        <p className="text-[10px] uppercase font-black tracking-widest opacity-80">{t('nav.account')}</p>
                        <p className="text-xl font-black mt-1 truncate max-w-[200px]">{currentUser ? getUserName(currentUser, t('common.user')) : t('nav.login')}</p>
                    </div>
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </NavLink>
            </div>
          </div>
        </div>
      </div>,
      document.body
    )}

    {showFullLanguageModal && (
      <LanguageModal
        onSelectLanguage={(lang) => {
          setLanguage(lang);
          setShowFullLanguageModal(false);
        }}
        onClose={() => setShowFullLanguageModal(false)}
      />
    )}

    <style>{`
      @keyframes slide-down {
        from { transform: translateY(-100%); }
        to { transform: translateY(0); }
      }
      .animate-slide-down {
        animation: slide-down 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
    `}</style>
    </>
  );
};

export default Header;