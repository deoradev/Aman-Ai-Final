
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';
import { useAuth } from '../hooks/useAuth';
import Onboarding from '../components/Onboarding';
import SEOMeta from '../components/SEOMeta';
import Logo from '../components/Logo';

// Media constants — swap these URLs for preview/production hosting as needed.
const HERO_VIDEO = 'https://muse.ai/files/667841669754352/1770254731332665/y1ij4rdlenepzlzyrnzckyn6/hero.mp4';
const HERO_VIDEO_MOBILE = 'https://muse.ai/files/667841669754352/2188298219225816/sq0o3um28zvk8yypzuqyijs7/hero-mobile.mp4';
const HERO_POSTER = 'https://www.amandigitalcare.com/assets/hero-poster.jpg?v=3';
const ORB_VIDEO = 'https://muse.ai/files/667841669754352/1210610021916816/55viqsbvppyryglkipgdnqwa/orb.mp4';
const PHOTO_NIGHT = 'https://www.amandigitalcare.com/assets/night.jpg?v=3';
const PHOTO_COUNSELLOR = 'https://www.amandigitalcare.com/assets/counsellor.jpg?v=3';
const PHOTO_SUNRISE = 'https://www.amandigitalcare.com/assets/sunrise.jpg?v=3';

const SecurityBadge: React.FC = () => (
    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-base-900/5 dark:bg-white/10 border border-base-900/10 dark:border-white/10 backdrop-blur-md mb-8 animate-fade-in-up">
        <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-base-900 dark:text-white">
            Private by design · Your data stays on your device
        </span>
    </div>
);

const HowItWorksSection: React.FC = () => {
    return (
        <section className="py-24 bg-base-50 dark:bg-base-950 relative overflow-hidden transition-colors duration-500">
             {/* Decorative Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary-100/20 dark:bg-primary-900/10 rounded-full blur-[100px] -z-10"></div>

            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-20 animate-on-scroll">
                    <span className="px-4 py-2 rounded-full bg-primary-100/50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-[10px] font-black uppercase tracking-widest border border-primary-200/50 dark:border-primary-800/50">
                        Our Methodology
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-base-900 dark:text-white mt-8 tracking-tighter">
                        Holistic Healing <br/>
                        <span className="text-primary-500">In Your Pocket.</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-12 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-base-200 dark:via-base-800 to-transparent z-0"></div>

                    {[
                        {
                            title: "Structure",
                            desc: "Choose a free, structured 90-day program with a small, doable task every day.",
                            icon: "📍",
                            delay: "delay-100"
                        },
                        {
                            title: "Support",
                            desc: "Talk to Aman, your 24/7 AI companion for cravings, anxiety and hard nights — Hindi or English.",
                            icon: "🤝",
                            delay: "delay-200"
                        },
                        {
                            title: "Strength",
                            desc: "Build resilience with daily tools like journaling, mood tracking, and mindfulness.",
                            icon: "🛡️",
                            delay: "delay-300"
                        }
                    ].map((item, idx) => (
                        <div key={idx} className={`relative z-10 flex flex-col items-center text-center group animate-on-scroll ${item.delay}`}>
                            <div className="w-24 h-24 bg-base-50 dark:bg-base-900 rounded-full border-4 border-base-100 dark:border-base-800 shadow-xl flex items-center justify-center text-4xl mb-8 group-hover:-translate-y-2 transition-transform duration-500 relative">
                                {item.icon}
                                <div className="absolute inset-0 bg-primary-500/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500"></div>
                            </div>
                            <h3 className="text-2xl font-black text-base-900 dark:text-white mb-3">{item.title}</h3>
                            <p className="text-base-600 dark:text-base-400 font-medium max-w-xs leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FounderQuoteSection: React.FC = () => (
    <section className="bg-primary-500 text-white py-24 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
            <p className="text-xs font-black uppercase tracking-[0.4em] mb-12 text-primary-100 opacity-90 animate-on-scroll">
                The Spark Behind The Mission
            </p>
            <blockquote className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight mb-16 animate-on-scroll delay-100">
                "This thought started from a son who believes in the power of kindness."
            </blockquote>
            <div className="flex flex-col items-center gap-2 animate-on-scroll delay-200">
                <cite className="text-2xl font-bold not-italic">— Devanshu Deora</cite>
                <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80">Founder, Aman AI Foundation</span>
            </div>
        </div>
        {/* Subtle texture or shine effect */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
    </section>
);

const ComparisonSection: React.FC = () => {
    const { t } = useLocalization();
    
    const CheckIcon = () => (
        <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center mx-auto shadow-md shadow-primary-500/20">
            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
        </div>
    );
    
    const CrossIcon = () => (
        <div className="w-6 h-6 bg-base-100 dark:bg-base-800 rounded-full flex items-center justify-center mx-auto">
             <svg className="w-3 h-3 text-base-300 dark:text-base-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </div>
    );

    return (
        <section className="py-24 bg-base-50 dark:bg-base-950 px-4 transition-colors duration-500">
            <div className="container mx-auto max-w-2xl text-center">
                <p className="text-primary-500 font-black uppercase tracking-[0.3em] text-[10px] mb-4">A Better Path</p>
                <h2 className="text-4xl md:text-6xl font-black mb-16 tracking-tighter text-base-900 dark:text-white leading-[0.9]">
                    A Better Path <br /><span className="text-primary-500">to Wellness.</span>
                </h2>
                
                <div className="bg-base-50 dark:bg-base-900 border border-base-200 dark:border-base-800 rounded-[2.5rem] shadow-soft-xl overflow-hidden">
                    {/* Header Row */}
                    <div className="grid grid-cols-3 border-b border-base-100 dark:border-base-800 bg-base-100/50 dark:bg-base-800/50">
                        <div className="py-6 px-2 flex items-center justify-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-base-400 dark:text-base-500">Values</span>
                        </div>
                        <div className="py-6 px-2 flex items-center justify-center border-x border-base-100 dark:border-base-800 bg-primary-500/10">
                            <div className="bg-primary-500 text-white px-3 py-1.5 rounded-lg shadow-lg shadow-primary-500/30">
                                <span className="text-[10px] font-black uppercase tracking-widest">Aman AI</span>
                            </div>
                        </div>
                        <div className="py-6 px-2 flex items-center justify-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-base-400 dark:text-base-500">Traditional</span>
                        </div>
                    </div>

                    {/* Rows */}
                    <div className="text-sm font-bold text-base-900 dark:text-base-100">
                        <div className="grid grid-cols-3 border-b border-base-100 dark:border-base-800 hover:bg-base-100 dark:hover:bg-base-800 transition-colors">
                            <div className="py-6 px-4 flex items-center justify-start md:justify-center">Cost</div>
                            <div className="py-6 px-4 flex items-center justify-center border-x border-base-100 dark:border-base-800 bg-primary-500/5 text-primary-600 dark:text-primary-400 font-black">
                                Free Forever
                            </div>
                            <div className="py-6 px-4 flex items-center justify-center opacity-50"><CrossIcon /></div>
                        </div>
                        
                        <div className="grid grid-cols-3 border-b border-base-100 dark:border-base-800 hover:bg-base-100 dark:hover:bg-base-800 transition-colors">
                            <div className="py-6 px-4 flex items-center justify-start md:justify-center">Availability</div>
                            <div className="py-6 px-4 flex items-center justify-center border-x border-base-100 dark:border-base-800 bg-primary-500/5">
                                <CheckIcon />
                            </div>
                            <div className="py-6 px-4 flex items-center justify-center opacity-50"><CrossIcon /></div>
                        </div>

                        <div className="grid grid-cols-3 border-b border-base-100 dark:border-base-800 hover:bg-base-100 dark:hover:bg-base-800 transition-colors">
                            <div className="py-6 px-4 flex items-center justify-start md:justify-center">Privacy</div>
                            <div className="py-6 px-4 flex items-center justify-center border-x border-base-100 dark:border-base-800 bg-primary-500/5">
                                <CheckIcon />
                            </div>
                            <div className="py-6 px-4 flex items-center justify-center opacity-50"><CrossIcon /></div>
                        </div>

                        <div className="grid grid-cols-3 hover:bg-base-100 dark:hover:bg-base-800 transition-colors">
                            <div className="py-6 px-4 flex items-center justify-start md:justify-center">Full Anonymity</div>
                            <div className="py-6 px-4 flex items-center justify-center border-x border-base-100 dark:border-base-800 bg-primary-500/5">
                                <CheckIcon />
                            </div>
                            <div className="py-6 px-4 flex items-center justify-center opacity-50"><CrossIcon /></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const HomePage: React.FC = () => {
  const { t } = useLocalization();
  const { currentUser } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const onboardingCompleted = localStorage.getItem('amandigitalcare-onboarding-completed');
    if (!onboardingCompleted && !currentUser) {
      setShowOnboarding(true);
    }
  }, [currentUser]);

  return (
    <>
    {showOnboarding && <Onboarding onClose={() => setShowOnboarding(false)} />}
    <SEOMeta title={t('seo.home.title')} description={t('seo.home.description')} />
    <div className="bg-base-50 dark:bg-base-950 transition-colors duration-500">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-4 overflow-hidden pt-20">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary-100/40 dark:bg-primary-900/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-100/30 dark:bg-amber-900/10 rounded-full blur-[100px] animate-pulse-slow animation-delay-2000"></div>
            </div>
            
            <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
                <SecurityBadge />

                <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-[0.85] text-base-900 dark:text-white mb-8 animate-fade-in-up">
                    <span className="text-primary-500">Healing</span> <br /> 
                    Starts Here.
                </h1>
                
                <p className="text-xl md:text-2xl text-base-600 dark:text-base-300 max-w-2xl mx-auto mb-12 leading-relaxed font-medium animate-fade-in-up animation-delay-300">
                    Your free, confidential AI companion for addiction recovery and mental wellness.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up animation-delay-500 w-full sm:w-auto">
                    <NavLink to="/dashboard" className="w-full sm:w-auto bg-primary-500 text-white font-black py-5 px-12 rounded-[2rem] text-xl hover:scale-105 transition-all shadow-2xl shadow-primary-500/30 uppercase tracking-widest active:scale-95">
                        {t('home.hero.button')}
                    </NavLink>
                    <NavLink to="/about" className="w-full sm:w-auto bg-base-100 dark:bg-base-800 text-base-900 dark:text-base-100 border border-base-200 dark:border-base-700 font-black py-5 px-12 rounded-[2rem] text-xl hover:bg-base-200 dark:hover:bg-base-700 transition-all uppercase tracking-widest active:scale-95">
                        Our Story
                    </NavLink>
                </div>

                <div className="relative mt-16 mb-14 w-full max-w-4xl aman-rise aman-rise-3">
                    <div className="glass glass-card overflow-hidden p-2">
                        <div className="relative w-full aspect-video rounded-[1.4rem] overflow-hidden bg-gradient-to-br from-amber-200 via-orange-100 to-emerald-100">
                            <img src={HERO_POSTER} alt="A young man breathing calmly as dawn breaks over a rooftop" className="absolute inset-0 w-full h-full object-cover" />
                            <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline poster={HERO_POSTER} onError={(e)=>{(e.target as HTMLVideoElement).style.display='none'}} aria-label="A young man breathing calmly as dawn breaks over a rooftop">
                            <source src={HERO_VIDEO_MOBILE} media="(max-width: 720px)" type="video/mp4" />
                            <source src={HERO_VIDEO} type="video/mp4" />
                            </video>
                        </div>
                    </div>
                    <NavLink to="/talk" aria-label="Talk to Aman" className="absolute -bottom-8 right-6 sm:right-10 flex items-center gap-3 glass rounded-full pl-1.5 pr-5 py-1.5 shadow-xl hover:scale-105 active:scale-95 transition-transform">
                        <video className="w-12 h-12 rounded-full object-cover" src={ORB_VIDEO} autoPlay muted loop playsInline aria-hidden="true" />
                        <span className="font-black text-sm text-base-900 dark:text-white">Boliye — Aman sun raha hai</span>
                    </NavLink>
                </div>
            </div>
        </section>

        {/* 2 AM story */}
        <section className="px-4 pb-4 bg-base-50 dark:bg-base-950">
            <figure className="container mx-auto max-w-6xl glass glass-card overflow-hidden grid md:grid-cols-2">
                <img src={PHOTO_NIGHT} alt="A man awake at 2 AM, phone light glowing in a dark room" loading="lazy" className="w-full h-72 md:h-full object-cover bg-gradient-to-br from-slate-800 to-amber-900" />
                <figcaption className="p-10 md:p-14 flex flex-col justify-center">
                    <p className="text-primary-500 font-black uppercase tracking-[0.3em] text-[10px] mb-4">2:07 AM</p>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-base-900 dark:text-white mb-5 leading-[0.95]">When the craving comes at night, Aman is awake.</h2>
                    <p className="text-lg text-base-600 dark:text-base-400 font-medium leading-relaxed">No appointment. No judgment. Thousands of people helped, one honest conversation at a time — and crisis help, Tele-MANAS 14416, always one tap away.</p>
                </figcaption>
            </figure>
        </section>

        <HowItWorksSection />

        <ComparisonSection />

        <section className="px-4 pb-24 bg-base-50 dark:bg-base-950">
            <figure className="container mx-auto max-w-6xl glass glass-card overflow-hidden grid md:grid-cols-2">
                <figcaption className="p-10 md:p-14 flex flex-col justify-center order-2 md:order-1">
                    <p className="text-primary-500 font-black uppercase tracking-[0.3em] text-[10px] mb-4">Human Support</p>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-base-900 dark:text-white mb-5 leading-[0.95]">When AI isn't enough, a human answers.</h2>
                    <p className="text-lg text-base-600 dark:text-base-400 font-medium leading-relaxed">Aman is a companion, not a therapist. When you need a person, our counsellor and India's crisis lines — 112 and Tele-MANAS 14416 — come first.</p>
                    <NavLink to="/support" className="mt-8 inline-block w-fit bg-primary-500 text-white font-black py-4 px-8 rounded-full hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-primary-500/30">Get Support</NavLink>
                </figcaption>
                <img src={PHOTO_COUNSELLOR} alt="A kind counsellor listening in warm morning light" loading="lazy" className="w-full h-72 md:h-full object-cover order-1 md:order-2 bg-gradient-to-br from-amber-100 to-emerald-100" />
            </figure>
        </section>

        <FounderQuoteSection />

        {/* Feature Bento Grid (Simplified) */}
        <section className="py-24 px-4 bg-base-50 dark:bg-base-950 transition-colors duration-500">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass glass-card p-10 flex flex-col justify-between min-h-[300px] group">
                        <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center justify-center text-3xl mb-6">💬</div>
                        <div>
                            <h3 className="text-3xl font-black tracking-tight mb-4 text-base-900 dark:text-white">24/7 Companion</h3>
                            <p className="text-lg text-base-600 dark:text-base-400 font-medium">Always awake, always listening. No judgment, just support whenever you need it.</p>
                        </div>
                    </div>
                    <div className="glass glass-card text-base-900 dark:text-base-100 p-10 flex flex-col justify-between min-h-[300px] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Logo size="large" />
                        </div>
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl mb-6 backdrop-blur-sm">🔒</div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-black tracking-tight mb-4">Local Privacy</h3>
                            <p className="text-lg text-base-600 dark:text-base-400 font-medium">Your data stays on your device. We don't see your journals, logs, or chats.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="px-4 bg-base-50 dark:bg-base-950">
            <figure className="container mx-auto max-w-6xl glass glass-card overflow-hidden relative">
                <img src={PHOTO_SUNRISE} alt="Walking toward sunrise past a tea stall" loading="lazy" className="w-full h-[420px] object-cover bg-gradient-to-br from-amber-200 to-orange-100" />
                <figcaption className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-black/55 to-transparent">
                    <p className="text-white text-2xl md:text-4xl font-black tracking-tight">Every sunrise is a second chance.</p>
                </figcaption>
            </figure>
        </section>

        {/* Final CTA */}
        <section className="py-32 text-center px-4 bg-base-50 dark:bg-base-950 transition-colors duration-500">
             <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-black text-base-900 dark:text-white tracking-tighter mb-8 leading-[0.9]">
                    Ready to begin?
                </h2>
                <p className="text-base-600 dark:text-base-400 text-xl font-medium mb-12 max-w-xl mx-auto">
                    Start a free 90-day program today. <br/>Free forever. Private by design.
                </p>
                <NavLink to="/programs" className="inline-block bg-primary-500 text-white font-black py-6 px-16 rounded-[2.5rem] text-2xl hover:scale-105 transition-all shadow-2xl uppercase tracking-widest active:scale-95 shadow-primary-500/30">
                    Claim Your Program
                </NavLink>
            </div>
        </section>
    </div>

    <style>{`
        @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        .animate-marquee {
            display: inline-block;
            animation: marquee 40s linear infinite;
        }
        @keyframes pulse-slow {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.05); }
        }
        .animate-pulse-slow {
            animation: pulse-slow 10s infinite ease-in-out;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-300 { animation-delay: 0.3s; }
        .animation-delay-500 { animation-delay: 0.5s; }
        
        .animate-fade-in-up {
            animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-on-scroll {
            opacity: 0;
            animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            animation-delay: 0.2s; 
        }
        .delay-100 { animation-delay: 0.3s; }
        .delay-200 { animation-delay: 0.4s; }
        .delay-300 { animation-delay: 0.5s; }
    `}</style>
    </>
  );
};

export default HomePage;
