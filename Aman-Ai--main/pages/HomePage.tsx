import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import SEOMeta from '../components/SEOMeta';

/**
 * Aman — seamless home (Phase 1, 2026-12-18)
 * One promise, everywhere: "The friend who stays."
 * Voice-orb first, guest-first, no walls before the first conversation.
 */

const CHIPS = [
  {
    label: 'Craving aa rahi hai',
    reply:
      'Aaj craving strong hai — theek hai, hum saath hain. Pehle 60 seconds: paani piyo, gehri saans lo. Phir batao, abhi trigger kya hua?',
  },
  {
    label: 'I feel anxious',
    reply:
      "I'm here. No fixing, no judgment. What's the loudest thought right now — say it exactly as it is.",
  },
  {
    label: 'Just listen',
    reply: "Of course. Take your time — I'm not going anywhere.",
  },
];

const SPACES = [
  {
    to: '/talk',
    title: 'Talk',
    desc: 'Speak or type. Aman listens first, advises only when you ask.',
  },
  {
    to: '/today',
    title: 'Today',
    desc: 'One gentle focus for today. No streak guilt, no scores.',
  },
  {
    to: '/journey',
    title: 'Journey',
    desc: 'Free recovery programs, journaling and mood patterns — at your pace.',
  },
  {
    to: '/support',
    title: 'Support',
    desc: 'Counsellor contact, helplines, community and crisis help. One tap, always.',
  },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [amanSays, setAmanSays] = useState(
    'Tap the light. Speak, or just breathe with Aman.'
  );
  const [listening, setListening] = useState(false);

  const handleOrb = () => {
    if (listening) {
      navigate('/talk');
      return;
    }
    setListening(true);
    setAmanSays('Listening… boliye, Aman sun raha hai.');
    window.setTimeout(() => {
      setAmanSays('“Main yahin hoon. Aaj ka din kaisa raha — sach mein?” Tap again to talk.');
      setListening(false);
    }, 1600);
  };

  return (
    <>
      <SEOMeta
        title="Aman Digital Care — The friend who stays"
        description="Private, judgment-free AI companion for addiction recovery and mental wellness. 24/7, in Hindi and English, on any phone. Free."
      />
      <div className="bg-base-50 dark:bg-base-950 transition-colors duration-500">
        {/* Seamless hero: orb first */}
        <section className="relative min-h-[92vh] flex flex-col justify-center items-center text-center px-4 overflow-hidden pt-16 pb-20">
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary-100/40 dark:bg-primary-900/20 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-100/30 dark:bg-amber-900/10 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <p className="text-[11px] font-black uppercase tracking-[0.35em] text-primary-600 dark:text-primary-400 mb-6 animate-fade-in-up">
              Aman Digital Care
            </p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] text-base-900 dark:text-white mb-5 animate-fade-in-up">
              The friend
              <br />
              <span className="text-primary-500">who stays.</span>
            </h1>
            <p className="text-lg md:text-xl text-base-600 dark:text-base-300 max-w-xl mx-auto mb-10 leading-relaxed font-medium animate-fade-in-up animation-delay-300">
              Private. Judgment-free. 24/7 — for recovery and mental wellness,
              in Hindi &amp; English, on any phone. Free.
            </p>

            <button
              onClick={handleOrb}
              aria-label="Talk to Aman"
              className="aman-orb rounded-full focus:outline-none focus:ring-4 focus:ring-primary-300"
            />

            <p
              aria-live="polite"
              className="mt-8 text-base md:text-lg text-base-700 dark:text-base-200 font-medium max-w-md min-h-[3.5rem]"
            >
              {amanSays}
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  onClick={() => setAmanSays(chip.reply)}
                  className="px-5 py-2.5 rounded-full border border-base-300 dark:border-base-700 bg-white/60 dark:bg-white/5 text-base-800 dark:text-base-100 font-semibold text-sm hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-all"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <NavLink
              to="/talk"
              className="mt-10 bg-primary-500 text-white font-black py-4 px-12 rounded-[2rem] text-lg hover:scale-105 transition-all shadow-2xl shadow-primary-500/30 uppercase tracking-widest active:scale-95"
            >
              Talk to Aman
            </NavLink>
            <p className="mt-5 text-sm text-base-500 dark:text-base-400 font-medium">
              🔒 Your words stay yours · No signup to start · SOS help always one tap away
            </p>
          </div>
        </section>

        {/* Four calm spaces */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-center text-base-900 dark:text-white mb-4">
              Four calm spaces. <span className="text-primary-500">Nothing else to learn.</span>
            </h2>
            <p className="text-center text-base-600 dark:text-base-400 font-medium mb-12 max-w-xl mx-auto">
              Everything Aman offers — programs, community, tools, counsellor
              support — lives inside these four doors.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SPACES.map((space) => (
                <NavLink
                  key={space.title}
                  to={space.to}
                  className="bg-white dark:bg-base-900 rounded-[2rem] p-8 shadow-soft border border-base-100 dark:border-base-800 hover:border-primary-400/60 hover:-translate-y-1 transition-all"
                >
                  <h3 className="text-2xl font-black tracking-tight text-base-900 dark:text-white mb-2">
                    {space.title}
                  </h3>
                  <p className="text-base-600 dark:text-base-400 font-medium leading-relaxed">
                    {space.desc}
                  </p>
                </NavLink>
              ))}
            </div>
          </div>
        </section>

        {/* Founder promise */}
        <section className="bg-primary-500 text-white py-20 px-6 relative overflow-hidden">
          <div className="container mx-auto max-w-4xl text-center relative z-10">
            <p className="text-xs font-black uppercase tracking-[0.4em] mb-10 text-primary-100 opacity-90">
              Why Aman exists
            </p>
            <blockquote className="text-3xl md:text-5xl font-black leading-[1.15] tracking-tight mb-12">
              “This thought started from a son who believes in the power of kindness.”
            </blockquote>
            <cite className="text-xl font-bold not-italic block">— Devanshu Deora</cite>
            <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80">
              Founder, Aman Digital Care
            </span>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
        </section>

        {/* Final CTA */}
        <section className="py-24 text-center px-4">
          <h2 className="text-4xl md:text-6xl font-black text-base-900 dark:text-white tracking-tighter mb-6 leading-[0.95]">
            Ready when you are.
          </h2>
          <p className="text-base-600 dark:text-base-400 text-lg font-medium mb-10 max-w-xl mx-auto">
            100% free. 100% anonymous to start. Aman is a companion, not a
            replacement for professional care — crisis help is always one tap away.
          </p>
          <NavLink
            to="/talk"
            className="inline-block bg-primary-500 text-white font-black py-5 px-14 rounded-[2.5rem] text-xl hover:scale-105 transition-all shadow-2xl uppercase tracking-widest active:scale-95 shadow-primary-500/30"
          >
            Talk to Aman
          </NavLink>
        </section>
      </div>

      <style>{`
        .aman-orb {
          width: 148px; height: 148px; border: none; cursor: pointer;
          background: radial-gradient(circle at 35% 30%, #ffe9b8, #f59e0b 45%, #0f766e 100%);
          box-shadow: 0 0 70px rgba(245,158,11,.45);
          animation: aman-breathe 4s ease-in-out infinite;
        }
        @keyframes aman-breathe { 0%,100% { transform: scale(1); } 50% { transform: scale(1.07); } }
        @media (prefers-reduced-motion: reduce) { .aman-orb { animation: none; } }
        @keyframes pulse-slow { 0%,100% { opacity:.3; transform:scale(1);} 50% { opacity:.5; transform:scale(1.05);} }
        .animate-pulse-slow { animation: pulse-slow 10s infinite ease-in-out; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-300 { animation-delay: .3s; }
        .animate-fade-in-up { animation: fadeInUp .8s cubic-bezier(.16,1,.3,1) forwards; opacity: 0; }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(40px);} to { opacity:1; transform:translateY(0);} }
      `}</style>
    </>
  );
};

export default HomePage;
