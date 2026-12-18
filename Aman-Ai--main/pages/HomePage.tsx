import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import SEOMeta from '../components/SEOMeta';

const CHIPS = [
  { label: 'Craving aa rahi hai', reply: 'Theek hai. Pehle 60 seconds mere saath — paani piyo, gehri saans lo. Phir batao, trigger kya hua?' },
  { label: 'I feel anxious', reply: "I'm here. No fixing, no judgment. Say the loudest thought — exactly as it is." },
  { label: 'Just listen', reply: "Of course. Take your time — I'm not going anywhere." },
  { label: 'Neend nahi aa rahi', reply: 'Raat lambi lagti hai, main jaanta hoon. Saans mere saath — andar… bahar… main yahin hoon.' },
];

const SPACES = [
  { to: '/talk', num: '01', title: 'Talk', desc: 'Speak or type, Hindi or English. Aman listens first — advises only when you ask.' },
  { to: '/today', num: '02', title: 'Today', desc: 'One gentle focus for today. No streak guilt. No scores. Just today.' },
  { to: '/journey', num: '03', title: 'Journey', desc: 'Free recovery programs, journaling and mood patterns — at your pace, for as long as it takes.' },
  { to: '/support', num: '04', title: 'Support', desc: 'A counsellor who answers. Helplines. Community. Crisis help — one tap, always.' },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [amanSays, setAmanSays] = useState('Tap the light. Boliye — Aman sun raha hai.');
  const [videoOk, setVideoOk] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const onResize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    window.addEventListener('resize', onResize);
    const embers = Array.from({ length: 70 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4, s: Math.random() * 0.35 + 0.08,
      drift: Math.random() * 0.6 - 0.3, a: Math.random() * 0.55 + 0.15,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const e of embers) {
        e.y -= e.s;
        e.x += e.drift * 0.3 + Math.sin(e.y / 60) * 0.15;
        if (e.y < -4) { e.y = h + 4; e.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251,191,36,${e.a})`;
        ctx.shadowColor = 'rgba(245,158,11,0.9)';
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <SEOMeta
        title="Aman Digital Care — The friend who stays"
        description="Private, judgment-free AI companion for addiction recovery and mental wellness. 24/7, in Hindi and English, on any phone. Free."
      />
      <div ref={rootRef} className="aman-v2">
        <section className="hero">
          {videoOk && (
            <video className="hero-video" poster="/assets/hero-poster.jpg" autoPlay muted loop playsInline
              onError={() => setVideoOk(false)} aria-hidden="true">
              <source src="https://muse.ai/files/667841669754352/2188298219225816/sq0o3um28zvk8yypzuqyijs7/hero-mobile.mp4" media="(max-width: 720px)" type="video/mp4" />
              <source src="https://muse.ai/files/667841669754352/1770254731332665/y1ij4rdlenepzlzyrnzckyn6/hero.mp4" type="video/mp4" />
            </video>
          )}
          <div className="hero-dawn" aria-hidden="true" />
          <canvas ref={canvasRef} className="embers" aria-hidden="true" />
          <div className="grain" aria-hidden="true" />
          <div className="hero-inner">
            <p className="kicker fade-1">Aman Digital Care</p>
            <h1 className="fade-2">The friend<br /><em>who stays.</em></h1>
            <p className="hero-sub fade-3">
              When the craving comes at 2&nbsp;AM, when nobody picks up —
              Aman is awake. Hindi. English. Free. Judgment-free.
            </p>
            <button className="orb fade-4" aria-label="Talk to Aman" onClick={() => navigate('/talk')}>
              <video src="https://muse.ai/files/667841669754352/1210610021916816/55viqsbvppyryglkipgdnqwa/orb.mp4" autoPlay muted loop playsInline aria-hidden="true" />
            </button>
            <p className="aman-says fade-4" aria-live="polite">{amanSays}</p>
            <div className="chips fade-5">
              {CHIPS.map((chip) => (
                <button key={chip.label} onClick={() => setAmanSays(chip.reply)}>{chip.label}</button>
              ))}
            </div>
            <NavLink to="/talk" className="cta fade-5">Talk to Aman</NavLink>
            <p className="trust fade-5">No signup to start · Your words stay yours · SOS help always one tap away</p>
          </div>
          <div className="scroll-hint" aria-hidden="true">↓</div>
        </section>

        <section className="story reveal">
          <p className="kicker">2:07 AM</p>
          <h2>Everyone else is asleep.<br /><em>The craving isn't.</em></h2>
          <p className="body">
            Recovery doesn't happen in office hours. It happens at 2&nbsp;AM,
            in the auto ride home, in the ten minutes after a fight.
            Aman was built for those minutes — a calm voice in your language,
            on any phone, that never sleeps and never judges.
          </p>
        </section>

        <figure className="photo reveal"><img src="/assets/night.jpg" alt="A man awake at 2 AM, phone light in a dark room" loading="lazy" /></figure>
        <section className="story alt reveal">
          <p className="kicker">The difference</p>
          <h2>Others sell privacy for ₹19,900.<br /><em>Aman gives presence — free.</em></h2>
          <div className="proof">
            <div><strong>Thousands</strong><span>of people helped</span></div>
            <div><strong>24×7</strong><span>Hindi &amp; English</span></div>
            <div><strong>14416</strong><span>Tele-MANAS crisis line, first</span></div>
            <div><strong>₹0</strong><span>free, on any phone</span></div>
          </div>
          <p className="body">
            And when AI isn't enough, a human is one tap away — a counsellor
            who actually answers. Aman is a companion, not a replacement for
            professional care. In crisis, we put real helplines first. Always.
          </p>
        </section>

        <figure className="photo reveal"><img src="/assets/counsellor.jpg" alt="A kind counsellor listening in warm morning light" loading="lazy" />
          <figcaption>When AI isn't enough, a human answers.</figcaption></figure>
        <section className="story reveal">
          <p className="kicker">Four calm spaces</p>
          <h2>Nothing else <em>to learn.</em></h2>
          <div className="spaces">
            {SPACES.map((s) => (
              <NavLink key={s.title} to={s.to} className="space">
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="go">Enter →</span>
              </NavLink>
            ))}
          </div>
        </section>

        <section className="founder reveal">
          <p className="kicker">Why Aman exists</p>
          <blockquote>“This thought started from a son who believes in the power of kindness.”</blockquote>
          <cite>Devanshu Deora</cite>
          <span className="role">Founder, Aman Digital Care</span>
        </section>

        <figure className="photo reveal"><img src="/assets/sunrise.jpg" alt="Walking toward sunrise past a tea stall" loading="lazy" /></figure>
        <section className="finale reveal">
          <div className="orb small" aria-hidden="true" />
          <h2>Ready when <em>you are.</em></h2>
          <p className="body center">100% free. Anonymous to start. The light stays on.</p>
          <NavLink to="/talk" className="cta">Talk to Aman</NavLink>
        </section>
      </div>

      <style>{`
        .aman-v2{background:#0b0906;color:#f5ead9;font-family:Georgia,'Times New Roman',serif;overflow-x:hidden}
        .aman-v2 .kicker{font-family:system-ui,sans-serif;font-size:11px;font-weight:700;letter-spacing:.45em;text-transform:uppercase;color:#fbbf24}
        .aman-v2 h1{font-size:clamp(52px,11vw,110px);line-height:.98;font-weight:500;letter-spacing:-.01em;margin:22px 0 18px}
        .aman-v2 h1 em,.aman-v2 h2 em{color:#f59e0b;font-style:italic}
        .aman-v2 h2{font-size:clamp(34px,6.5vw,58px);line-height:1.08;font-weight:500;margin:18px 0 16px}
        .hero{position:relative;min-height:100svh;display:flex;align-items:center;justify-content:center;text-align:center;padding:110px 20px 70px;overflow:hidden}
        .hero-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.72}
        .hero-dawn{position:absolute;inset:0;background:radial-gradient(ellipse 90% 55% at 50% 82%,rgba(245,158,11,.5),rgba(180,83,9,.22) 48%,transparent 74%),radial-gradient(ellipse 70% 40% at 50% -5%,rgba(255,237,213,.13),transparent 70%),linear-gradient(180deg,rgba(11,9,6,.55),rgba(11,9,6,.15) 45%,#0b0906 96%)}
        .embers{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
        .grain{position:absolute;inset:0;pointer-events:none;opacity:.5;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.16'/%3E%3C/svg%3E")}
        .hero-inner{position:relative;z-index:2;max-width:760px;display:flex;flex-direction:column;align-items:center}
        .hero-sub{font-family:system-ui,sans-serif;font-size:clamp(15px,2.4vw,19px);line-height:1.65;color:#e3d3b4;max-width:560px}
        .orb{width:128px;height:128px;border:none;border-radius:50%;cursor:pointer;margin:38px auto 16px;background:radial-gradient(circle at 38% 34%,#fff7e0,#fcd34d 32%,#f59e0b 58%,#92400e 90%);box-shadow:0 0 80px 26px rgba(245,158,11,.45),0 0 180px 70px rgba(245,158,11,.16);animation:breathe 4.5s ease-in-out infinite;transition:transform .3s}
        .orb:hover{transform:scale(1.06)}
        .orb{overflow:hidden;padding:0}
        .orb video{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
        .photo{margin:0;position:relative}
        .photo img{width:100%;height:min(78vh,720px);object-fit:cover;display:block;filter:saturate(1.05)}
        .photo::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#0b0906 0%,transparent 22%,transparent 72%,#0b0906 100%)}
        .photo figcaption{position:absolute;bottom:34px;left:0;right:0;text-align:center;font-style:italic;font-size:clamp(18px,3vw,26px);color:#fde9c8;z-index:2;text-shadow:0 2px 24px rgba(0,0,0,.8)}
        .orb.small{width:64px;height:64px;cursor:default;margin:0 auto 26px}
        @keyframes breathe{0%,100%{scale:1}50%{scale:1.09}}
        .aman-says{font-style:italic;font-size:clamp(16px,2.6vw,20px);color:#fde9c8;min-height:56px;max-width:520px;line-height:1.5}
        .chips{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin-top:8px;font-family:system-ui,sans-serif}
        .chips button{background:rgba(255,255,255,.05);border:1px solid rgba(251,191,36,.35);color:#f5ead9;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:600;cursor:pointer;backdrop-filter:blur(6px);transition:all .25s}
        .chips button:hover{background:rgba(245,158,11,.18);border-color:#f59e0b;transform:translateY(-1px)}
        .cta{display:inline-block;margin-top:30px;background:#f59e0b;color:#1c1206;font-family:system-ui,sans-serif;font-weight:800;letter-spacing:.14em;text-transform:uppercase;font-size:14px;padding:18px 44px;border-radius:999px;text-decoration:none;box-shadow:0 12px 44px rgba(245,158,11,.4);transition:all .25s}
        .cta:hover{background:#fbbf24;transform:translateY(-2px) scale(1.02)}
        .trust{font-family:system-ui,sans-serif;font-size:12px;color:#b39d74;margin-top:18px}
        .scroll-hint{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);color:#fbbf24;font-size:20px;animation:bob 2.2s ease-in-out infinite;z-index:2}
        @keyframes bob{0%,100%{transform:translate(-50%,0);opacity:.5}50%{transform:translate(-50%,8px);opacity:1}}
        .fade-1,.fade-2,.fade-3,.fade-4,.fade-5{opacity:0;animation:rise 1s cubic-bezier(.2,.7,.2,1) forwards}
        .fade-2{animation-delay:.15s}.fade-3{animation-delay:.35s}.fade-4{animation-delay:.55s}.fade-5{animation-delay:.75s}
        @keyframes rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
        .story{max-width:920px;margin:0 auto;padding:110px 24px}
        .story.alt{background:radial-gradient(ellipse 80% 60% at 50% 40%,rgba(245,158,11,.09),transparent 70%);border-top:1px solid rgba(251,191,36,.14);border-bottom:1px solid rgba(251,191,36,.14);max-width:none}
        .story.alt>*{max-width:920px;margin-left:auto;margin-right:auto}
        .body{font-family:system-ui,sans-serif;font-size:16px;line-height:1.8;color:#cbbc9f;max-width:640px}
        .body.center{margin:0 auto;text-align:center}
        .proof{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin:36px 0;font-family:system-ui,sans-serif}
        @media(min-width:720px){.proof{grid-template-columns:repeat(4,1fr)}}
        .proof div{background:rgba(255,255,255,.035);border:1px solid rgba(251,191,36,.18);border-radius:18px;padding:24px 16px;text-align:center}
        .proof strong{display:block;font-family:Georgia,serif;font-size:30px;font-weight:500;color:#fde9c8}
        .proof span{font-size:12px;color:#a89372;line-height:1.5;display:block;margin-top:6px}
        .spaces{display:grid;grid-template-columns:1fr;gap:14px;margin-top:36px}
        @media(min-width:720px){.spaces{grid-template-columns:1fr 1fr}}
        .space{display:block;text-decoration:none;color:inherit;background:linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.015));border:1px solid rgba(251,191,36,.16);border-radius:24px;padding:34px 30px;transition:all .3s}
        .space:hover{border-color:rgba(245,158,11,.65);transform:translateY(-4px);box-shadow:0 24px 60px rgba(0,0,0,.5)}
        .space .num{font-family:system-ui,sans-serif;font-size:12px;font-weight:800;letter-spacing:.3em;color:#f59e0b}
        .space h3{font-size:32px;font-weight:500;margin:12px 0 10px}
        .space p{font-family:system-ui,sans-serif;font-size:14.5px;line-height:1.7;color:#cbbc9f}
        .space .go{display:inline-block;margin-top:18px;font-family:system-ui,sans-serif;font-size:13px;font-weight:700;color:#fbbf24}
        .founder{text-align:center;padding:120px 24px;background:radial-gradient(ellipse 70% 60% at 50% 50%,rgba(245,158,11,.13),transparent 72%)}
        .founder blockquote{font-size:clamp(28px,5.5vw,46px);line-height:1.3;font-style:italic;max-width:820px;margin:26px auto 30px}
        .founder cite{display:block;font-size:19px;font-style:normal;color:#fde9c8}
        .founder .role{font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#a89372}
        .finale{text-align:center;padding:110px 24px 140px}
        .reveal{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
        .reveal.in{opacity:1;transform:none}
        @media(prefers-reduced-motion:reduce){.aman-v2 *{animation:none!important;transition:none!important}.reveal,.fade-1,.fade-2,.fade-3,.fade-4,.fade-5{opacity:1;transform:none}}
      `}</style>
    </>
  );
};

export default HomePage;
