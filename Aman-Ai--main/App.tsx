import React, { useState, useEffect, lazy, Suspense, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LocalizationProvider, useLocalization } from './hooks/useLocalization';
import { AuthProvider } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import { ConnectivityProvider } from './hooks/useConnectivity';
import { PushNotificationsProvider } from './hooks/usePushNotifications';
import { useSponsorNotifications } from './hooks/useSponsorNotifications';
import PageWrapper from './components/PageWrapper';
import ErrorBoundary from './components/ErrorBoundary';
import CalmNav from './components/CalmNav';

import { ToastContext, Toast, ToastType } from './hooks/useToast';
import { ToastContainer } from './components/ToastContainer';

// Lazy load all page components
const HomePage = lazy(() => import('./pages/HomePage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ApproachPage = lazy(() => import('./pages/ApproachPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const LiveTalkPage = lazy(() => import('./pages/LiveTalkPage'));
const ToolkitPage = lazy(() => import('./pages/ToolkitPage'));
const ConversationPracticePage = lazy(() => import('./pages/ConversationPracticePage'));
const GroupSessionPage = lazy(() => import('./pages/GroupSessionPage'));
const PreventionPlanPage = lazy(() => import('./pages/PreventionPlanPage'));
const SoberCirclePage = lazy(() => import('./pages/SoberCirclePage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage'));
const CookiePolicyPage = lazy(() => import('./pages/CookiePolicyPage'));
const PoliciesPage = lazy(() => import('./pages/PoliciesPage'));
const OfflinePage = lazy(() => import('./pages/OfflinePage'));

const Header = lazy(() => import('./components/Header'));
const Footer = lazy(() => import('./components/Footer'));
const LanguageModal = lazy(() => import('./components/LanguageModal'));
const CrisisSupportModal = lazy(() => import('./components/CrisisSupportModal'));

const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback((message: string, type: ToastType = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(prevToasts => [...prevToasts, { id, message, type }]);
        setTimeout(() => {
            setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
        }, 4000);
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <ToastContainer toasts={toasts} />
        </ToastContext.Provider>
    );
};

const PageLoader: React.FC = () => (
  <div className="flex-grow flex items-center justify-center min-h-[calc(100vh-8rem)]">
    <div className="relative">
      <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  </div>
);


const NotFoundPage: React.FC = () => (
  <div style={{background:'#0b0906',color:'#f5ead9',minHeight:'70vh',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',padding:'80px 24px',fontFamily:"Georgia,serif"}}>
    <p style={{fontFamily:'system-ui',fontSize:11,letterSpacing:'.45em',textTransform:'uppercase',color:'#fbbf24'}}>Aman Digital Care</p>
    <h1 style={{fontSize:'clamp(38px,8vw,64px)',fontWeight:500,margin:'20px 0 14px'}}>This page wandered off.<br/><em style={{color:'#f59e0b'}}>You don't have to.</em></h1>
    <p style={{fontFamily:'system-ui',color:'#cbbc9f',maxWidth:440,lineHeight:1.7}}>The link may be old or mistyped. Aman is still here — talk, or get support right now.</p>
    <div style={{display:'flex',gap:12,marginTop:30,flexWrap:'wrap',justifyContent:'center'}}>
      <a href="/talk" style={{background:'#f59e0b',color:'#1c1206',fontFamily:'system-ui',fontWeight:800,letterSpacing:'.12em',textTransform:'uppercase',fontSize:13,padding:'16px 36px',borderRadius:999,textDecoration:'none'}}>Talk to Aman</a>
      <a href="/support" style={{border:'1px solid rgba(251,191,36,.5)',color:'#f5ead9',fontFamily:'system-ui',fontWeight:700,fontSize:13,padding:'16px 36px',borderRadius:999,textDecoration:'none'}}>Get Support</a>
    </div>
  </div>
);

const CrisisButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
    <button
        onClick={onClick}
        className="fixed bottom-24 lg:bottom-6 right-6 bg-warning-500 text-white w-16 h-16 rounded-full shadow-soft-lg flex items-center justify-center z-50 transform hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-warning-300 group"
        aria-label="Crisis Support"
    >
        <span className="font-black text-xl group-hover:animate-bounce">SOS</span>
    </button>
);

const AppContent: React.FC = () => {
  const { setLanguage, isLoaded } = useLocalization();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showCrisisModal, setShowCrisisModal] = useState(false);
  
  useSponsorNotifications();

  // Seamless entry (Phase 1): never block the first conversation with a
  // language wall. Language auto-detects / defaults; user can change it
  // anytime from the header. Modal only opens on explicit request.
  useEffect(() => {
    const storedLanguage = localStorage.getItem('amandigitalcare-language');
    if (!storedLanguage && typeof navigator !== 'undefined') {
      const browserLang = navigator.language?.slice(0, 2);
      if (browserLang && ['en', 'hi', 'es'].includes(browserLang)) {
        setLanguage(browserLang);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang);
    setShowLanguageModal(false);
  };
  
  if (!isLoaded) {
    return (
      <div className="flex flex-col min-h-screen bg-base-50 dark:bg-base-950 justify-center items-center">
        <PageLoader />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-base-50 dark:bg-base-950 text-base-900 dark:text-base-50 selection:bg-primary-500/30">
      <div className="animated-gradient-bg"></div>
      <Suspense fallback={null}>
        {showLanguageModal && <LanguageModal onSelectLanguage={handleLanguageSelect} />}
        {showCrisisModal && <CrisisSupportModal onClose={() => setShowCrisisModal(false)} />}
      </Suspense>
      <Suspense fallback={<div className="h-16" />}>
        <Header />
      </Suspense>
      <main className="flex-grow flex flex-col z-10 relative pb-20 lg:pb-0">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
            {/* The four calm spaces (Phase 2) — friendly aliases over existing pages */}
            <Route path="/talk" element={<PageWrapper><LiveTalkPage /></PageWrapper>} />
            <Route path="/today" element={<PageWrapper><DashboardPage /></PageWrapper>} />
            <Route path="/journey" element={<PageWrapper><ProgramsPage /></PageWrapper>} />
            <Route path="/support" element={<PageWrapper><ResourcesPage /></PageWrapper>} />
            <Route path="/dashboard" element={<PageWrapper><DashboardPage /></PageWrapper>} />
            <Route path="/analytics" element={<PageWrapper><AnalyticsPage /></PageWrapper>} />
            <Route path="/programs" element={<PageWrapper><ProgramsPage /></PageWrapper>} />
            <Route path="/resources" element={<PageWrapper><ResourcesPage /></PageWrapper>} />
            <Route path="/community" element={<PageWrapper><CommunityPage /></PageWrapper>} />
            <Route path="/group-session" element={<PageWrapper><GroupSessionPage /></PageWrapper>} />
            <Route path="/live-talk" element={<PageWrapper><LiveTalkPage /></PageWrapper>} />
            <Route path="/toolkit" element={<PageWrapper><ToolkitPage /></PageWrapper>} />
            <Route path="/conversation-practice" element={<PageWrapper><ConversationPracticePage /></PageWrapper>} />
            <Route path="/prevention-plan" element={<PageWrapper><PreventionPlanPage /></PageWrapper>} />
            {/* Fix: Removed broken recursive Route usage and implemented correct PageWrapper pattern */}
            <Route path="/sober-circle" element={<PageWrapper><SoberCirclePage /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
            <Route path="/our-approach" element={<PageWrapper><ApproachPage /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
            <Route path="/profile" element={<PageWrapper><ProfilePage /></PageWrapper>} />
            <Route path="/privacy-policy" element={<PageWrapper><PrivacyPolicyPage /></PageWrapper>} />
            <Route path="/terms-of-service" element={<PageWrapper><TermsOfServicePage /></PageWrapper>} />
            <Route path="/disclaimer" element={<PageWrapper><DisclaimerPage /></PageWrapper>} />
            <Route path="/cookie-policy" element={<PageWrapper><CookiePolicyPage /></PageWrapper>} />
            <Route path="/policies" element={<PageWrapper><PoliciesPage /></PageWrapper>} />
            <Route path="/offline" element={<PageWrapper><OfflinePage /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
          </Routes>
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <CalmNav />
      <CrisisButton onClick={() => setShowCrisisModal(true)} />
      <style>{`
        .animated-gradient-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          background: radial-gradient(circle at 10% 20%, rgba(var(--color-primary-100), 0.5), transparent 40%),
                      radial-gradient(circle at 80% 90%, rgba(var(--color-secondary-500), 0.2), transparent 50%),
                      rgba(var(--color-base-50), 1);
          background-size: 200% 200%;
        }
        .dark .animated-gradient-bg {
          background: radial-gradient(circle at 10% 20%, rgba(var(--color-primary-900), 0.3), transparent 40%),
                      radial-gradient(circle at 80% 90%, rgba(var(--color-secondary-500), 0.1), transparent 50%),
                      rgba(var(--color-base-950), 1);
        }
        @media (prefers-reduced-motion: no-preference) {
          .animated-gradient-bg {
            animation: gradient-animation 20s ease-in-out infinite;
          }
        }
        @keyframes gradient-animation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        body {
            line-height: 1.6;
            letter-spacing: -0.011em;
            text-rendering: optimizeLegibility;
            -webkit-font-smoothing: antialiased;
        }
      `}</style>
    </div>
  )
}

const App: React.FC = () => {
    return (
      <Router>
        <ConnectivityProvider>
          <AuthProvider>
            <ThemeProvider>
              <LocalizationProvider>
                <PushNotificationsProvider>
                  <ToastProvider>
                    <ErrorBoundary>
                        <AppContent />
                    </ErrorBoundary>
                  </ToastProvider>
                </PushNotificationsProvider>
              </LocalizationProvider>
            </ThemeProvider>
          </AuthProvider>
        </ConnectivityProvider>
      </Router>
    )
}

export default App;