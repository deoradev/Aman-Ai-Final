import React, { useMemo, useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { useTheme } from '../hooks/useTheme';

/**
 * The Living Garden — Aman's centrepiece.
 * A plant that literally grows with the user's real progress:
 * program day + journal streak + challenges + journal entries + mood check-ins
 * = growth points -> seed -> sprout -> leaves -> bloom -> glowing tree.
 * Day/night aware (yellow sun / green-glow moon), fireflies, swaying leaves,
 * tap to water it and receive an affirmation. Reduced-motion respected in CSS.
 */

interface GrowthGardenProps {
  day: number;
  journalStreak: number;
  completedChallenges: number;
  journalCount?: number;
  moodCount?: number;
}

const STAGES = [
  { key: 'seed', min: 0 },
  { key: 'sprout', min: 15 },
  { key: 'leaves', min: 40 },
  { key: 'bloom', min: 90 },
  { key: 'tree', min: 160 },
] as const;

// Deterministic pseudo-random so the garden is stable between renders.
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const GrowthGarden: React.FC<GrowthGardenProps> = ({
  day,
  journalStreak,
  completedChallenges,
  journalCount = 0,
  moodCount = 0,
}) => {
  const { t } = useLocalization();
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const [waterCount, setWaterCount] = useState(0);
  const [affirmation, setAffirmation] = useState<number | null>(null);

  const points =
    day + journalStreak * 3 + completedChallenges * 4 + journalCount * 2 + moodCount;
  const stageIndex = STAGES.reduce(
    (acc, s, i) => (points >= s.min ? i : acc),
    0
  );
  const stage = STAGES[stageIndex];
  const next = STAGES[stageIndex + 1];
  const growth = Math.min(1, points / 200); // 0..1 overall maturity

  const stemTop = 300 - 60 - growth * 170; // y of the crown
  const leafCount = Math.min(26, 2 + Math.floor(growth * 24));
  const flowerCount =
    stageIndex >= 3 ? Math.min(9, 2 + Math.floor(journalStreak / 3)) : 0;
  const fruitGlow = stageIndex >= 4;

  const leaves = useMemo(
    () =>
      Array.from({ length: leafCount }).map((_, i) => {
        const f = leafCount === 1 ? 1 : i / (leafCount - 1);
        const y = 300 - 30 - f * (300 - 30 - stemTop - 10);
        const side = i % 2 === 0 ? -1 : 1;
        const len = 26 + rand(i + 3) * 34 * (0.5 + growth);
        const lift = 14 + rand(i + 40) * 22;
        return { i, y, side, len, lift, delay: (i % 7) * 0.35 };
      }),
    [leafCount, stemTop, growth]
  );

  const flowers = useMemo(
    () =>
      Array.from({ length: flowerCount }).map((_, i) => {
        const angle = (i / Math.max(flowerCount, 1)) * Math.PI * 2 + 0.6;
        const r = 34 + rand(i + 90) * 46;
        return {
          i,
          cx: 200 + Math.cos(angle) * r,
          cy: stemTop + 18 + Math.sin(angle) * r * 0.62,
          delay: i * 0.4,
        };
      }),
    [flowerCount, stemTop]
  );

  const fireflies = useMemo(
    () =>
      Array.from({ length: dark ? 22 : 12 }).map((_, i) => ({
        i,
        cx: 30 + rand(i + 200) * 340,
        cy: 40 + rand(i + 300) * 220,
        r: 1.4 + rand(i + 400) * 2.2,
        delay: rand(i + 500) * 6,
        dur: 5 + rand(i + 600) * 6,
      })),
    [dark]
  );

  const handleWater = () => {
    setWaterCount((c) => c + 1);
    setAffirmation((a) => ((a ?? -1) + 1) % 5);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleWater}
        aria-label={`${t('garden.title')}. ${t(`garden.stage.${stage.key}`)}. ${t('garden.tap_hint')}`}
        className="aman-garden group relative block w-full overflow-hidden rounded-[2rem] text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/60"
      >
        <svg viewBox="0 0 400 360" className="block h-auto w-full" role="img">
          <defs>
            <linearGradient id="garden-sky" x1="0" y1="0" x2="0" y2="1">
              {dark ? (
                <>
                  <stop offset="0%" stopColor="#04120c" />
                  <stop offset="55%" stopColor="#0a2a1a" />
                  <stop offset="100%" stopColor="#123524" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#fef9e7" />
                  <stop offset="55%" stopColor="#fef3c7" />
                  <stop offset="100%" stopColor="#dcfce7" />
                </>
              )}
            </linearGradient>
            <radialGradient id="garden-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={dark ? '#a7f3d0' : '#fde68a'} />
              <stop offset="60%" stopColor={dark ? '#34d399' : '#f59e0b'} stopOpacity="0.85" />
              <stop offset="100%" stopColor={dark ? '#34d399' : '#f59e0b'} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="garden-leaf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
            <linearGradient id="garden-stem" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#166534" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
          </defs>

          <rect width="400" height="360" fill="url(#garden-sky)" />

          {/* Sun by day (yellow), moon-glow by night (green) */}
          <circle cx="326" cy="64" r="58" fill="url(#garden-sun)" className="aman-garden-pulse" />
          <circle cx="326" cy="64" r={dark ? 17 : 24} fill={dark ? '#d1fae5' : '#fbbf24'} />
          {dark && <circle cx="318" cy="58" r="15" fill="#0a2a1a" opacity="0.55" />}

          {/* Stars / pollen */}
          {fireflies.map((f) => (
            <circle
              key={f.i}
              cx={f.cx}
              cy={f.cy}
              r={f.r}
              fill={dark ? '#fde68a' : '#f59e0b'}
              className="aman-firefly"
              style={{ animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }}
            />
          ))}

          {/* Rolling hills */}
          <path d="M0 300 Q 90 262 190 292 T 400 286 V360 H0 Z" fill={dark ? '#0f3d26' : '#bbf7d0'} opacity="0.8" />
          <path d="M0 322 Q 120 292 230 316 T 400 312 V360 H0 Z" fill={dark ? '#14532d' : '#86efac'} />

          {/* Soil mound */}
          <ellipse cx="200" cy="318" rx="86" ry="20" fill={dark ? '#292018' : '#92400e'} opacity="0.9" />
          <ellipse cx="200" cy="312" rx="64" ry="14" fill={dark ? '#3a2c1e' : '#b45309'} />

          {/* Roots of light (tree stage) */}
          {fruitGlow && (
            <g stroke="#fbbf24" strokeWidth="1.6" opacity="0.55" fill="none" className="aman-garden-pulse">
              <path d="M200 312 Q 160 330 128 326" />
              <path d="M200 312 Q 240 330 272 326" />
              <path d="M200 314 Q 200 336 200 344" />
            </g>
          )}

          {/* Seed / sprout base */}
          {stageIndex === 0 && (
            <g className="aman-sway" style={{ transformOrigin: '200px 310px' }}>
              <ellipse cx="200" cy="306" rx="13" ry="9" fill="#f59e0b" />
              <path d="M200 300 Q 192 282 178 280 Q 184 296 200 300" fill="url(#garden-leaf)" />
              <path d="M200 300 Q 208 282 222 280 Q 216 296 200 300" fill="url(#garden-leaf)" />
            </g>
          )}

          {/* Stem — gentle S-curve, grows with points */}
          {stageIndex > 0 && (
            <path
              d={`M200 312 C 188 ${300 - growth * 60}, 214 ${stemTop + 70}, 200 ${stemTop}`}
              fill="none"
              stroke="url(#garden-stem)"
              strokeWidth={5 + growth * 6}
              strokeLinecap="round"
              className="aman-stem-grow"
            />
          )}

          {/* Leaves, swaying */}
          {stageIndex > 0 &&
            leaves.map((leaf) => (
              <g
                key={leaf.i}
                className="aman-sway"
                style={{
                  transformOrigin: `200px ${leaf.y}px`,
                  animationDelay: `${leaf.delay}s`,
                }}
              >
                <path
                  d={`M200 ${leaf.y} Q ${200 + leaf.side * leaf.len * 0.7} ${leaf.y - leaf.lift} ${200 + leaf.side * leaf.len} ${leaf.y - leaf.lift * 1.5} Q ${200 + leaf.side * leaf.len * 0.45} ${leaf.y + 4} 200 ${leaf.y}`}
                  fill="url(#garden-leaf)"
                  opacity={0.82 + (leaf.i % 3) * 0.06}
                />
              </g>
            ))}

          {/* Crown glow + flowers */}
          {stageIndex >= 2 && (
            <circle cx="200" cy={stemTop + 16} r={44 + growth * 40} fill="url(#garden-sun)" opacity="0.5" className="aman-garden-pulse" />
          )}
          {flowers.map((f) => (
            <g key={f.i} className="aman-bloom" style={{ transformOrigin: `${f.cx}px ${f.cy}px`, animationDelay: `${f.delay}s` }}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  cx={f.cx + Math.cos((a * Math.PI) / 180) * 7}
                  cy={f.cy + Math.sin((a * Math.PI) / 180) * 7}
                  rx="6.5"
                  ry="4.5"
                  fill={fruitGlow ? '#fde68a' : '#fbbf24'}
                  transform={`rotate(${a} ${f.cx + Math.cos((a * Math.PI) / 180) * 7} ${f.cy + Math.sin((a * Math.PI) / 180) * 7})`}
                />
              ))}
              <circle cx={f.cx} cy={f.cy} r="4" fill="#b45309" />
            </g>
          ))}

          {/* Watering droplets (re-keyed each tap) */}
          {waterCount > 0 && (
            <g key={waterCount} fill="#38bdf8">
              {Array.from({ length: 14 }).map((_, i) => (
                <circle
                  key={i}
                  cx={150 + rand(i + waterCount * 31) * 100}
                  cy={stemTop - 46 + rand(i + 77) * 18}
                  r={2 + rand(i + 9) * 2.4}
                  className="aman-droplet"
                  style={{ animationDelay: `${rand(i + 5) * 0.35}s` }}
                />
              ))}
            </g>
          )}
        </svg>

        {/* Stage badge */}
        <span className="absolute left-4 top-4 rounded-full bg-black/35 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-amber-200 backdrop-blur-md">
          {t(`garden.stage.${stage.key}`)}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/35 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-200 backdrop-blur-md">
          {t('dash.growth_points', { count: points })}
        </span>
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[
          t('garden.stat_day', { day }),
          t('garden.stat_streak', { count: journalStreak }),
          t('garden.stat_challenges', { count: completedChallenges }),
          t('garden.stat_moods', { count: moodCount }),
        ].map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Progress to next stage */}
      <div className="mt-4">
        <div className="h-2 overflow-hidden rounded-full bg-base-200/70 dark:bg-base-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-lime-400 to-emerald-500 transition-all duration-1000"
            style={{
              width: `${next ? Math.min(100, ((points - stage.min) / (next.min - stage.min)) * 100) : 100}%`,
            }}
          />
        </div>
        <p className="mt-2 text-xs font-semibold text-base-500 dark:text-base-400" aria-live="polite">
          {affirmation !== null
            ? `${t('garden.watered')} · ${t(`garden.affirmation_${affirmation + 1}`)}`
            : next
              ? `${t('garden.next_stage', { count: next.min - points })} · ${t('garden.tap_hint')}`
              : `${t('garden.max_stage')} · ${t('garden.tap_hint')}`}
        </p>
      </div>
    </div>
  );
};

export default GrowthGarden;
