import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Program, DailyChallenge, MoodEntry, JournalEntry, Goal, Resource, Milestone, WellnessEntry, PreventionPlan } from '../types';
import { useLocalization } from '../hooks/useLocalization';
import { useAuth } from '../hooks/useAuth';
import Chatbot from '../components/Chatbot';
import { PERSONAS, RESOURCES } from '../constants';
import SEOMeta from '../components/SEOMeta';
import { calculateJournalStreak, getUserName, calculateMilestones, programName, personaName, milestoneTitle } from '../utils';
import { safeParse } from '../safeParse';
import GrowthGarden from '../components/GrowthGarden';
import SponsorInsightCard from '../components/AIInsightCard';
import TodayFocus from '../components/TodayFocus';
import ClinicalSyncCard from '../components/ClinicalSyncCard';
import PullToRefresh from '../components/PullToRefresh';
import ConfirmModal from '../components/ConfirmModal';

const getGreeting = (t: (key: string) => string) => {
  const hour = new Date().getHours();
  if (hour < 5 || hour >= 22) return t('dashboard.greeting.night');
  if (hour < 12) return t('dashboard.greeting.morning');
  if (hour < 18) return t('dashboard.greeting.afternoon');
  return t('dashboard.greeting.evening');
};

const ProgressRing: React.FC<{ percentage: number; day: number }> = ({ percentage, day }) => { const { t } = useLocalization(); return (
    <div className="relative flex items-center justify-center w-32 h-32 group transition-transform duration-500 hover:scale-105">
        <svg className="w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-base-200 dark:text-base-700" />
            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                strokeDasharray={364.4}
                strokeDashoffset={364.4 - (364.4 * Math.min(percentage, 100)) / 100}
                className="text-primary-500 transition-all duration-1000 ease-out"
                strokeLinecap="round"
            />
        </svg>
        <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-black text-white tracking-tighter">{day}</span>
            <span className="text-[10px] uppercase font-black text-amber-200/70 tracking-widest">{t('dash.day')}</span>
        </div>
    </div>
); };

/* Classy dark sidebar (desktop) — grouped nav, active pill, amber/green accent. */
const SIDEBAR_GROUPS: { titleKey: string; items: { to: string; labelKey: string; dot: string }[] }[] = [
  { titleKey: 'nav.spaces', items: [
    { to: '/', labelKey: 'nav.home', dot: 'bg-emerald-400' },
    { to: '/talk', labelKey: 'nav.talk', dot: 'bg-emerald-400' },
    { to: '/dashboard', labelKey: 'nav.today', dot: 'bg-amber-400' },
    { to: '/programs', labelKey: 'nav.journey', dot: 'bg-amber-400' },
    { to: '/resources', labelKey: 'nav.support', dot: 'bg-emerald-300' },
  ]},
  { titleKey: 'nav.features', items: [
    { to: '/live-talk', labelKey: 'nav.live_talk', dot: 'bg-emerald-500' },
    { to: '/toolkit', labelKey: 'nav.toolkit', dot: 'bg-amber-500' },
    { to: '/analytics', labelKey: 'nav.analytics', dot: 'bg-amber-500' },
    { to: '/prevention-plan', labelKey: 'nav.prevention_plan', dot: 'bg-emerald-500' },
    { to: '/profile', labelKey: 'nav.account', dot: 'bg-emerald-300' },
  ]},
];

const DashboardSidebar: React.FC = () => {
  const { t } = useLocalization();
  return (
    <aside className="hidden lg:block lg:col-span-2">
      <div className="sticky top-28 rounded-[1.75rem] border border-amber-300/15 bg-amber-500/[0.07] p-4 backdrop-blur-2xl">
        {SIDEBAR_GROUPS.map((group) => (
          <div key={group.titleKey} className="mb-5 last:mb-1">
            <p className="px-3 pb-2 text-[10px] font-black uppercase tracking-[0.28em] text-amber-200/50">{t(group.titleKey)}</p>
            <nav className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-full px-3.5 py-2.5 text-sm font-semibold transition-all duration-300 hover:translate-x-0.5 ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-600/80 to-emerald-600/80 text-white shadow-lg shadow-emerald-900/40'
                        : 'text-amber-100/70 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                  <span className="truncate">{t(item.labelKey)}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
};

/* Minimal 7-day bar chart card (mood / journal). */
const WeekBars: React.FC<{ title: string; values: number[]; max: number; accent: string }> = ({ title, values, max, accent }) => (
  <section className="rounded-[1.75rem] border border-amber-300/15 bg-amber-500/[0.07] p-6 backdrop-blur-2xl transition-transform duration-500 hover:-translate-y-1">
    <h3 className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-200/60">{title}</h3>
    <div className="mt-5 flex h-24 items-end gap-2">
      {values.map((v, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-20 w-full items-end overflow-hidden rounded-full bg-white/5">
            <div
              className={`w-full rounded-full bg-gradient-to-t ${accent} transition-all duration-1000`}
              style={{ height: `${Math.max(6, (v / Math.max(max, 1)) * 100)}%` }}
            />
          </div>
          <span className="text-[9px] font-bold text-amber-200/50">
            {new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString(undefined, { weekday: 'narrow' })}
          </span>
        </div>
      ))}
    </div>
  </section>
);

/* Premium extras: quick actions, affirmation, rhythm heatmap, next milestone. */
const QuickActions: React.FC<{ onJournal: () => void }> = ({ onJournal }) => {
  const { t } = useLocalization();
  const items = [
    { to: '/talk', label: t('dash.qa_talk'), icon: '💬', grad: 'from-amber-600 to-emerald-500' },
    { to: '/live-talk', label: t('dash.qa_voice'), icon: '🎙️', grad: 'from-emerald-600 to-teal-500' },
    { to: '/toolkit', label: t('dash.qa_breathe'), icon: '🌬️', grad: 'from-amber-500 to-yellow-400' },
  ];
  return (
    <section aria-label={t('dash.quick_actions')} className="mb-8 grid grid-cols-4 gap-3 sm:gap-4">
      {items.map((it) => (
        <NavLink key={it.to} to={it.to} className="aman-glow aman-shine group rounded-[1.5rem] border border-amber-300/15 bg-amber-500/[0.08] p-4 text-center backdrop-blur-2xl">
          <span className={`mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${it.grad} text-lg shadow-lg transition-transform duration-500 group-hover:scale-110`} aria-hidden="true">{it.icon}</span>
          <span className="block text-[11px] font-black uppercase tracking-widest text-amber-100/85">{it.label}</span>
        </NavLink>
      ))}
      <button onClick={onJournal} className="aman-glow aman-shine group rounded-[1.5rem] border border-amber-300/15 bg-amber-500/[0.08] p-4 text-center backdrop-blur-2xl">
        <span className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-500 text-lg shadow-lg transition-transform duration-500 group-hover:scale-110" aria-hidden="true">🌱</span>
        <span className="block text-[11px] font-black uppercase tracking-widest text-amber-100/85">{t('dash.qa_journal')}</span>
      </button>
    </section>
  );
};

const AffirmationCard: React.FC = () => {
  const { t } = useLocalization();
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return (
    <section className="aman-glow relative overflow-hidden rounded-[1.75rem] border border-emerald-300/20 bg-gradient-to-br from-amber-900/70 via-amber-800/40 to-emerald-900/50 p-6 backdrop-blur-2xl">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-400/25 blur-3xl" />
      <p className="text-[11px] font-black uppercase tracking-[0.28em] text-emerald-200/80">✦ {t('dash.affirmation_today')}</p>
      <p className="mt-3 text-2xl font-black leading-snug tracking-tight text-white">{t(`garden.affirmation_${(dayOfYear % 5) + 1}`)}</p>
    </section>
  );
};

const RhythmHeatmap: React.FC<{ journals: JournalEntry[]; moods: MoodEntry[] }> = ({ journals, moods }) => {
  const { t } = useLocalization();
  const cells = Array.from({ length: 28 }).map((_, i) => {
    const d = new Date(Date.now() - (27 - i) * 86400000).toISOString().split('T')[0];
    const hasJournal = journals.some((j) => j.date === d);
    const mood = moods.find((m) => m.date === d);
    const score = (hasJournal ? 2 : 0) + (mood ? (mood.mood === 'happy' ? 2 : mood.mood === 'neutral' ? 1 : 1) : 0);
    return { d, score };
  });
  const empty = cells.every((c) => c.score === 0);
  const bg = (score: number) =>
    score >= 4 ? 'linear-gradient(145deg,#92400e,#10b981)' :
    score === 3 ? 'linear-gradient(145deg,#b45309,#d97706)' :
    score === 2 ? 'rgba(52,211,153,.55)' :
    score === 1 ? 'rgba(52,211,153,.28)' : 'rgba(255,255,255,.06)';
  return (
    <section className="aman-glow rounded-[1.75rem] border border-amber-300/15 bg-amber-500/[0.07] p-6 backdrop-blur-2xl">
      <h3 className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-200/60">{t('dash.rhythm')}</h3>
      <p className="mt-1 text-xs font-medium text-amber-200/50">{t('dash.rhythm_hint')}</p>
      {empty ? (
        <div className="aman-empty mt-5 rounded-2xl px-4 py-8 text-center">
          <div className="text-4xl" aria-hidden="true">🌱</div>
          <p className="mx-auto mt-3 max-w-xs text-sm font-semibold text-amber-100/75">{t('dash.rhythm_empty')}</p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-7 gap-1.5" role="img" aria-label={t('dash.rhythm_hint')}>
          {cells.map((c) => (
            <div key={c.d} className="aman-heat" title={c.d} style={{ background: bg(c.score), boxShadow: c.score >= 3 ? '0 0 12px rgba(245,158,11,.45)' : undefined }} />
          ))}
        </div>
      )}
    </section>
  );
};

const NextMilestoneCard: React.FC<{ currentDay: number }> = ({ currentDay }) => {
  const { t } = useLocalization();
  const targets = [7, 14, 30, 60, 90];
  const next = targets.find((d) => d >= currentDay);
  const prev = [...targets].reverse().find((d) => d < currentDay) ?? 0;
  const pct = next ? Math.min(100, ((currentDay - prev) / Math.max(1, next - prev)) * 100) : 100;
  return (
    <section className="aman-glow rounded-[1.75rem] border border-amber-300/15 bg-amber-500/[0.07] p-6 backdrop-blur-2xl">
      <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-200/60">🏆 {t('dash.next_milestone')}</p>
      <p className="mt-3 text-xl font-black tracking-tight text-white">
        {!next ? t('dash.milestone_done') : next === currentDay ? t('dash.milestone_today', { day: next }) : t('dash.milestone_in', { count: next - currentDay, day: next })}
      </p>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-black/40">
        <div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-emerald-500 to-emerald-400 transition-all duration-1000" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-3 flex justify-between text-[10px] font-black uppercase tracking-widest text-amber-200/50">
        <span>{t('dash.day')} {prev || 1}</span><span>{t('dash.day')} {next ?? 90}</span>
      </div>
    </section>
  );
};

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useLocalization();
  const { getScopedKey, currentUser } = useAuth();

  const [program, setProgram] = useState<Program | null>(null);
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge | null>(null);
  const [isChallengeCompleted, setIsChallengeCompleted] = useState(false);
  const [completedChallengesCount, setCompletedChallengesCount] = useState(0);
  const [journalStreak, setJournalStreak] = useState(0);
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState<MoodEntry['mood'] | null>(null);
  const [journalText, setJournalText] = useState('');
  const [isJournalSaved, setIsJournalSaved] = useState(false);
  const [newMilestones, setNewMilestones] = useState<Milestone[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<string>(() => {
    return localStorage.getItem(getScopedKey('persona')) || 'therapist';
  });

  const journalSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const storedProgram = localStorage.getItem(getScopedKey('program'));
      const enrollmentDate = localStorage.getItem(getScopedKey('enrollmentDate'));
      
      if (storedProgram && enrollmentDate) {
        const parsedProgram: Program = safeParse(storedProgram, null as unknown as Program);
        setProgram(parsedProgram);

        const completedChallenges: number[] = safeParse(localStorage.getItem(getScopedKey('completedChallenges')), []);
        const journals: JournalEntry[] = safeParse(localStorage.getItem(getScopedKey('journal-entries')), []);
        const moods: MoodEntry[] = safeParse(localStorage.getItem(getScopedKey('mood-history')), []);
        
        setMoodHistory(moods);
        setJournalEntries(journals);
        setJournalStreak(calculateJournalStreak(journals));
        setCompletedChallengesCount(completedChallenges.length);

        const startDate = new Date(enrollmentDate);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - startDate.getTime());
        const day = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        const allMilestones = calculateMilestones({ currentDay: day, journalStreak: calculateJournalStreak(journals), completedChallenges: completedChallenges.length });
        const seenMilestones: string[] = safeParse(localStorage.getItem(getScopedKey('seenMilestones')), []);
        const unseen = allMilestones.filter(m => !seenMilestones.includes(m.id));
        if (unseen.length > 0) setNewMilestones(unseen);

        setCurrentDay(day > 90 ? 90 : day);
        const todayStr = new Date().toISOString().split('T')[0];
        setDailyChallenge(parsedProgram.dailyChallenges.find(c => c.day === day) || null);
        setIsChallengeCompleted(completedChallenges.includes(day));
        const todaysMood = moods.find(m => m.date === todayStr);
        if (todaysMood) setSelectedMood(todaysMood.mood);
        const todaysJournal = journals.find(j => j.date === todayStr);
        if (todaysJournal) setJournalText(todaysJournal.text);
      } else {
        navigate('/programs');
      }
    } catch (e) { navigate('/programs'); }
  }, [navigate, language, getScopedKey, currentUser]);

  const handleMoodSelect = (mood: MoodEntry['mood']) => {
    setSelectedMood(mood);
    const todayStr = new Date().toISOString().split('T')[0];
    const key = getScopedKey('mood-history');
    const moods: MoodEntry[] = safeParse(localStorage.getItem(key), []);
    const newMoods = moods.filter(m => m.date !== todayStr);
    newMoods.push({ date: todayStr, mood });
    localStorage.setItem(key, JSON.stringify(newMoods));
    setMoodHistory(newMoods);
  };

  const handleSaveJournal = async () => {
    if (journalText.trim() === '' || !program) return;
    const todayStr = new Date().toISOString().split('T')[0];
    const key = getScopedKey('journal-entries');
    const journals: JournalEntry[] = safeParse(localStorage.getItem(key), []);
    const newJournals = [...journals.filter(j => j.date !== todayStr), { date: todayStr, text: journalText }];
    localStorage.setItem(key, JSON.stringify(newJournals));
    setJournalEntries(newJournals);
    setJournalStreak(calculateJournalStreak(newJournals));
    setIsJournalSaved(true);
    setTimeout(() => setIsJournalSaved(false), 3000);
  };

  const handlePersonaChange = (personaId: string) => {
    setSelectedPersona(personaId);
    localStorage.setItem(getScopedKey('persona'), personaId);
  };

  const userDisplayName = currentUser ? getUserName(currentUser, t('common.user')) : t('utils.user_name.guest');

  if (!program) return null;

  return (
    <>
      <SEOMeta title={t('dashboard_extra.seo_title')} description={t('dashboard_extra.seo_description')} noIndex={true} />
      <PullToRefresh onRefresh={() => window.location.reload()}>
        <div className="min-h-screen py-8 px-3 sm:px-5 lg:px-8 bg-[#0a0f0a] text-white transition-colors duration-500" style={{backgroundImage:"radial-gradient(900px 500px at 15% -5%, rgba(217,119,6,.28), transparent 60%), radial-gradient(800px 480px at 90% 0%, rgba(16,185,129,.16), transparent 55%)"}}>
          <div className="container mx-auto">
            {/* Forbes-Class Header Section */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8 animate-fade-in-up">
              <div>
                <h1 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tighter">
                  {getGreeting(t)}, <span className="text-primary-500">{userDisplayName}</span>
                </h1>
                <div className="flex items-center gap-3 mt-4">
                    <span className="px-3 py-1 bg-primary-500/10 text-primary-600 dark:text-primary-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-primary-500/20">
                        {t('dashboard_extra.program_journey', { program: programName(t, program) })}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-base-300"></span>
                    <span className="text-xs font-bold text-amber-200/70 italic">{t('dashboard_extra.day_of_90', { day: currentDay })}</span>
                </div>
              </div>
              <div className="bg-amber-500/[0.08] backdrop-blur-3xl p-5 rounded-[2.5rem] glass-card aman-rise shadow-soft-lg border border-amber-300/15 flex items-center gap-8 group">
                <ProgressRing percentage={(currentDay/90)*100} day={currentDay} />
                <div className="border-l border-amber-300/15 h-16" />
                <div className="text-center pr-6">
                    <p className="text-4xl font-black text-primary-500 tracking-tighter group-hover:scale-110 transition-transform">{journalStreak}</p>
                    <p className="text-[10px] uppercase font-black text-amber-200/60 tracking-widest mt-1">{t('dash.streak')}</p>
                </div>
              </div>
            </header>

            {/* Hero stat — streak as the balance-card centrepiece */}
            <section className="relative mb-8 overflow-hidden rounded-[2rem] border border-emerald-300/20 p-7 sm:p-9 animate-fade-in-up"
              style={{ background: 'linear-gradient(120deg, rgba(69,26,3,.85), rgba(217,119,6,.55) 45%, rgba(5,150,105,.55))' }}>
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/30 blur-3xl" />
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-emerald-100/80">{t('dash.streak')}</p>
              <div className="mt-2 flex flex-wrap items-end gap-x-6 gap-y-2">
                <span className="text-6xl sm:text-7xl font-black leading-none tracking-tighter text-white">{journalStreak}</span>
                <span className="pb-2 text-sm font-bold text-emerald-100/90">{t('garden.stat_day', { day: currentDay })} · {t('garden.stat_challenges', { count: completedChallengesCount })}</span>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-black/30">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-emerald-400 transition-all duration-1000" style={{ width: `${Math.min(100, (currentDay / 90) * 100)}%` }} />
              </div>
            </section>

            <QuickActions onJournal={() => journalSectionRef.current?.scrollIntoView({ behavior: 'smooth' })} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8">
              <DashboardSidebar />
              <div className="lg:col-span-6 space-y-8 min-w-0">
                {newMilestones.map(m => (
                    <div key={m.id} className="animate-enter bg-gradient-to-r from-primary-500 to-primary-600 text-white p-8 rounded-[2rem] shadow-2xl flex items-center gap-8 border-b-8 border-primary-700 relative overflow-hidden group">
                        <div className="absolute -right-10 -bottom-10 text-white/10 text-9xl font-black rotate-12 group-hover:rotate-45 transition-transform duration-1000 uppercase select-none">{t('dashboard_extra.top')}</div>
                        <span className="text-7xl filter drop-shadow-2xl">{m.icon}</span>
                        <div className="relative z-10">
                            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-white/70">{t('dash.milestone')}</p>
                            <h2 className="text-3xl font-black tracking-tight mt-1">{milestoneTitle(t, m)}</h2>
                            <div className="flex gap-4 mt-4">
                                <button onClick={() => {
                                    const seen = safeParse(localStorage.getItem(getScopedKey('seenMilestones')), []);
                                    localStorage.setItem(getScopedKey('seenMilestones'), JSON.stringify([...seen, m.id]));
                                    setNewMilestones(prev => prev.filter(x => x.id !== m.id));
                                }} className="bg-white text-primary-600 font-black px-6 py-2 rounded-xl text-xs uppercase tracking-widest hover:bg-primary-50 transition-all">{t('dash.dismiss')}</button>
                                <NavLink to="/analytics" className="bg-primary-700/30 backdrop-blur-md text-white border border-white/20 font-black px-6 py-2 rounded-xl text-xs uppercase tracking-widest hover:bg-primary-700 transition-all">{t('dash.view_story')}</NavLink>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Persona Switcher Section */}
                <section className="bg-amber-500/[0.08] backdrop-blur-xl p-8 rounded-[2.5rem] glass-card aman-rise aman-rise-1 shadow-soft border border-amber-300/15">
                    <h2 className="text-xs font-black text-primary-500 uppercase tracking-[0.3em] mb-6">{t('dashboard.persona.title')}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {PERSONAS.map(p => (
                            <button 
                                key={p.id}
                                onClick={() => handlePersonaChange(p.id)}
                                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${selectedPersona === p.id ? 'bg-primary-500 border-primary-500 text-white shadow-xl shadow-primary-500/30 scale-105' : 'bg-white/50 dark:bg-base-800/50 border-transparent hover:border-primary-300 text-base-600 dark:text-amber-200/60'}`}
                            >
                                <div className="text-2xl" dangerouslySetInnerHTML={{ __html: p.icon }} />
                                <span className="text-[10px] font-black uppercase tracking-widest text-center leading-tight">{personaName(t, p)}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <TodayFocus
                    programId={program.id}
                    dailyChallenge={dailyChallenge}
                    isChallengeCompleted={isChallengeCompleted}
                    onCompleteChallenge={() => {
                        const key = getScopedKey('completedChallenges');
                        const completed = safeParse(localStorage.getItem(key), []);
                        if (!completed.includes(currentDay)) {
                            localStorage.setItem(key, JSON.stringify([...completed, currentDay]));
                            setCompletedChallengesCount(completed.length + 1);
                        }
                        setIsChallengeCompleted(true);
                    }}
                    selectedMood={selectedMood}
                    onMoodSelect={handleMoodSelect}
                    onStartJournal={() => journalSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <SponsorInsightCard moods={moodHistory} journalEntries={journalEntries} journalStreak={journalStreak} userName={userDisplayName} currentDay={currentDay} completedChallenges={completedChallengesCount} />
                    <ClinicalSyncCard moods={moodHistory} journals={journalEntries} programName={programName(t, program)} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-1 gap-10">
                    <section className="bg-amber-500/[0.07] backdrop-blur-3xl p-8 rounded-[2rem] glass-card aman-rise aman-rise-2 shadow-soft border border-amber-300/15">
                        <h2 className="text-xl font-black text-white tracking-tight">{t('garden.title')}</h2>
                        <p className="mt-1 mb-6 text-sm font-medium text-amber-200/70">{t('garden.subtitle')}</p>
                        <GrowthGarden day={currentDay} journalStreak={journalStreak} completedChallenges={completedChallengesCount} journalCount={journalEntries.length} moodCount={moodHistory.length} />
                    </section>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <WeekBars
                        title={t('dash.mood_week')}
                        max={3}
                        accent="from-amber-600 to-emerald-400"
                        values={Array.from({ length: 7 }).map((_, i) => {
                            const d = new Date(Date.now() - (6 - i) * 86400000).toISOString().split('T')[0];
                            const m = moodHistory.find((x) => x.date === d);
                            return m ? (m.mood === 'happy' ? 3 : m.mood === 'neutral' ? 2 : 1) : 0;
                        })}
                    />
                    <WeekBars
                        title={t('dash.journal_week')}
                        max={1}
                        accent="from-emerald-600 to-teal-400"
                        values={Array.from({ length: 7 }).map((_, i) => {
                            const d = new Date(Date.now() - (6 - i) * 86400000).toISOString().split('T')[0];
                            return journalEntries.some((x) => x.date === d) ? 1 : 0;
                        })}
                    />
                </div>

                <AffirmationCard />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <NextMilestoneCard currentDay={currentDay} />
                    <RhythmHeatmap journals={journalEntries} moods={moodHistory} />
                </div>

                <section ref={journalSectionRef} className="bg-amber-500/[0.09] backdrop-blur-3xl p-10 rounded-[2.5rem] glass-card aman-rise aman-rise-3 shadow-soft border border-amber-300/15">
                    <h2 className="text-3xl font-black text-white tracking-tighter mb-8">{t('dash.reflection')}</h2>
                    <textarea 
                        value={journalText}
                        onChange={(e) => setJournalText(e.target.value)}
                        placeholder={t('dashboard_extra.journal_placeholder')}
                        rows={5}
                        className="w-full p-6 border border-amber-300/15 rounded-3xl focus:ring-8 focus:ring-primary-500/10 bg-amber-500/[0.08] text-base-800 dark:text-white transition-all text-lg leading-relaxed"
                    />
                    <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></div>
                            <span className="text-[10px] font-black text-amber-200/60 uppercase tracking-widest">{t('dash.encryption')}</span>
                        </div>
                        <button onClick={handleSaveJournal} className="w-full sm:w-auto bg-base-900 text-white dark:bg-base-100 dark:text-base-900 font-black py-4 px-12 rounded-2xl hover:bg-primary-500 hover:text-white transition-all shadow-xl hover:-translate-y-1 active:scale-95 text-xs uppercase tracking-[0.2em]">
                             {isJournalSaved ? t('dashboard_extra.entry_secured') : t('dashboard_extra.lock_entry')}
                        </button>
                    </div>
                </section>
              </div>

              <div className="lg:col-span-4 h-[85vh] lg:sticky top-28">
                  <Chatbot key={selectedPersona} personaId={selectedPersona} />
              </div>
            </div>
          </div>
        </div>
      </PullToRefresh>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-enter { animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </>
  );
};

export default DashboardPage;