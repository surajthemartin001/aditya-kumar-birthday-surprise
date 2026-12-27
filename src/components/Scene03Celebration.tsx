import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { musicEngine } from '../utils/musicEngine';
import { ConfettiBurst } from './ConfettiBurst';
import { LuxuryBalloons } from './LuxuryBalloons';

const CANDLE_POSITIONS = [110, 145, 180, 215, 250];

export function Scene03Celebration() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [confettiKey, setConfettiKey] = useState(0);
  const [wishRevealed, setWishRevealed] = useState(false);

  const handleCakeClick = () => {
    if (candlesLit) {
      setCandlesLit(false);
      setWishRevealed(true);
      setConfettiKey((k) => k + 1);
      musicEngine.playCelebrationChime();
    } else {
      setConfettiKey((k) => k + 1);
      musicEngine.playCelebrationChime();
    }
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setWishRevealed(false);
  };

  return (
    <section
      id="scene-celebration"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8"
      aria-labelledby="celebration-heading"
    >
      <LuxuryBalloons />
      <ConfettiBurst triggerKey={confettiKey} />

      <div
        className={`pointer-events-none absolute left-1/2 top-[52%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-1000 sm:h-[600px] sm:w-[600px] ${
          candlesLit
            ? 'bg-[radial-gradient(circle,rgba(245,204,114,0.22)_0%,rgba(124,92,255,0.14)_48%,transparent_72%)] opacity-100'
            : 'bg-[radial-gradient(circle,rgba(124,92,255,0.22)_0%,rgba(229,192,123,0.08)_50%,transparent_72%)] opacity-80'
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
          className="text-xs font-medium tracking-[0.24em] text-[#e5c07b] sm:text-sm"
        >
          27 दिसंबर — तुम्हारा ख़ास दिन
        </motion.p>

        <motion.h2
          id="celebration-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, delay: 0.12 }}
          className="text-gold-shimmer mt-4 font-serif text-[clamp(2.25rem,7.2vw,4.5rem)] font-bold leading-[1.2]"
        >
          जन्मदिन मुबारक हो, आदित्य!
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-full max-w-[360px]"
        >
          <button
            id="birthday-cake-btn"
            type="button"
            onClick={handleCakeClick}
            aria-label={
              candlesLit
                ? 'मोमबत्तियाँ बुझाने और जश्न मनाने के लिए केक पर टैप करें'
                : 'और कॉन्फेटी बरसाने के लिए केक पर टैप करें'
            }
            className="group relative mx-auto block w-full cursor-pointer rounded-3xl p-2 transition-transform duration-300 hover:scale-[1.025] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b] active:scale-[0.985]"
          >
            <svg
              viewBox="0 0 360 280"
              className="h-auto w-full drop-shadow-[0_28px_46px_rgba(0,0,0,0.85)]"
              role="img"
              aria-label="जलती हुई मोमबत्तियों वाला शाही जन्मदिन केक"
            >
              <defs>
                <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6a4f23" />
                  <stop offset="28%" stopColor="#f5e2ba" />
                  <stop offset="52%" stopColor="#c89e52" />
                  <stop offset="78%" stopColor="#fff2d2" />
                  <stop offset="100%" stopColor="#6a4f23" />
                </linearGradient>
                <linearGradient id="tierBottom" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1b1236" />
                  <stop offset="32%" stopColor="#352063" />
                  <stop offset="68%" stopColor="#26164a" />
                  <stop offset="100%" stopColor="#120b26" />
                </linearGradient>
                <linearGradient id="tierTop" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#251847" />
                  <stop offset="35%" stopColor="#452a7d" />
                  <stop offset="72%" stopColor="#2e1b57" />
                  <stop offset="100%" stopColor="#181031" />
                </linearGradient>
                <linearGradient id="goldGlaze" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#c89b4b" />
                  <stop offset="30%" stopColor="#fff0c9" />
                  <stop offset="60%" stopColor="#e5c07b" />
                  <stop offset="100%" stopColor="#9e742f" />
                </linearGradient>
                <linearGradient id="candleBody" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#d8c39b" />
                  <stop offset="50%" stopColor="#fff7e6" />
                  <stop offset="100%" stopColor="#bfa068" />
                </linearGradient>
                <radialGradient id="flameGlow" cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="#fbbf24" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="outerFlame" cx="50%" cy="68%" r="60%">
                  <stop offset="0%" stopColor="#fff8d6" />
                  <stop offset="48%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#ea580c" stopOpacity="0.9" />
                </radialGradient>
              </defs>

              <ellipse cx="180" cy="250" rx="134" ry="16" fill="rgba(0,0,0,0.55)" />
              <ellipse cx="180" cy="236" rx="146" ry="20" fill="url(#plateGrad)" />
              <ellipse cx="180" cy="231" rx="138" ry="15" fill="#111022" fillOpacity="0.72" />
              <ellipse cx="180" cy="231" rx="136" ry="13" fill="url(#plateGrad)" fillOpacity="0.22" />

              <path
                d="M66 164 L66 222 C66 234 294 234 294 222 L294 164 Z"
                fill="url(#tierBottom)"
              />
              <ellipse cx="180" cy="164" rx="114" ry="15" fill="#462b7e" />
              <path
                d="M66 208 C66 220 294 220 294 208 L294 215 C294 227 66 227 66 215 Z"
                fill="url(#goldGlaze)"
              />
              <path
                d="M66 164 C66 150 294 150 294 164 L294 176 C284 185 274 171 264 178 C252 186 244 198 234 186 C224 174 214 191 200 183 C188 176 178 196 166 184 C154 172 142 192 128 182 C114 172 104 194 94 181 C84 169 74 186 66 176 Z"
                fill="url(#goldGlaze)"
              />

              {Array.from({ length: 13 }).map((_, idx) => {
                const t = idx / 12;
                const x = 78 + t * 204;
                const y = 224 + Math.sin(t * Math.PI) * 7;
                return (
                  <circle
                    key={`bp-${idx}`}
                    cx={x}
                    cy={y}
                    r="3.2"
                    fill="#fff3d4"
                    fillOpacity="0.92"
                  />
                );
              })}

              <path
                d="M96 106 L96 160 C96 171 264 171 264 160 L264 106 Z"
                fill="url(#tierTop)"
              />
              <ellipse cx="180" cy="106" rx="84" ry="13" fill="#593899" />
              <path
                d="M96 106 C96 93 264 93 264 106 L264 117 C252 127 242 114 232 123 C220 134 212 116 198 126 C186 136 174 114 162 125 C150 136 138 117 126 124 C114 131 106 116 96 119 Z"
                fill="#f8eed7"
                fillOpacity="0.96"
              />

              {Array.from({ length: 11 }).map((_, idx) => {
                const t = idx / 10;
                const x = 104 + t * 152;
                const y = 160 + Math.sin(t * Math.PI) * 5;
                return <circle key={`tp-${idx}`} cx={x} cy={y} r="3" fill="#e5c07b" />;
              })}

              {[120, 180, 240].map((cx) => (
                <path
                  key={`gem-${cx}`}
                  d={`M${cx} 191 L${cx + 4.5} 198 L${cx} 205 L${cx - 4.5} 198 Z`}
                  fill="#fff0c9"
                  fillOpacity="0.9"
                />
              ))}

              {CANDLE_POSITIONS.map((cx, idx) => (
                <g key={`candle-${idx}`}>
                  {candlesLit && <circle cx={cx} cy="54" r="24" fill="url(#flameGlow)" />}
                  <ellipse cx={cx} cy="105" rx="6" ry="2.2" fill="rgba(0,0,0,0.35)" />
                  <rect
                    x={cx - 4.5}
                    y="69"
                    width="9"
                    height="36"
                    rx="2.5"
                    fill="url(#candleBody)"
                  />
                  <line x1={cx - 4} y1="82" x2={cx + 4} y2="77" stroke="#d4a351" strokeWidth="1.6" />
                  <line x1={cx - 4} y1="95" x2={cx + 4} y2="90" stroke="#d4a351" strokeWidth="1.6" />
                  <line x1={cx} y1="69" x2={cx} y2="63" stroke="#1c1917" strokeWidth="1.4" strokeLinecap="round" />

                  {candlesLit ? (
                    <g className="candle-flame">
                      <path
                        d={`M${cx} 39 C${cx + 7.5} 50 ${cx + 7.5} 62 ${cx} 64 C${cx - 7.5} 62 ${cx - 7.5} 50 ${cx} 39 Z`}
                        fill="url(#outerFlame)"
                      />
                      <path
                        className="candle-flame-inner"
                        d={`M${cx} 47 C${cx + 3.6} 54 ${cx + 3.6} 61 ${cx} 62 C${cx - 3.6} 61 ${cx - 3.6} 54 ${cx} 47 Z`}
                        fill="#ffffff"
                      />
                    </g>
                  ) : (
                    <g className="smoke-puff">
                      <circle cx={cx} cy="56" r="4.5" fill="rgba(245,226,186,0.45)" />
                      <circle cx={cx + 2} cy="48" r="3" fill="rgba(248,246,242,0.3)" />
                    </g>
                  )}
                </g>
              ))}
            </svg>
          </button>
        </motion.div>

        <div className="mt-4 min-h-[115px] w-full max-w-lg">
          <AnimatePresence mode="wait">
            {!wishRevealed ? (
              <motion.p
                key="hint"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#e5c07b]/28 bg-[#e5c07b]/[0.08] px-5 py-2.5 text-xs font-medium text-[#f5e2ba]"
              >
                <Flame className="h-4 w-4 text-[#fbbf24]" />
                <span>मोमबत्तियाँ बुझाने के लिए केक पर टैप करें</span>
              </motion.p>
            ) : (
              <motion.div
                key="wish"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="luxury-glass rounded-2xl px-6 py-5"
              >
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#e5c07b]">
                  <Sparkles className="h-4 w-4" />
                  <span>दिल की दुआ</span>
                </p>
                <p className="mt-2 font-serif text-lg leading-relaxed text-[#f8f6f2] sm:text-xl">
                  दुआ है कि इस साल तुम्हारे दिल की हर अच्छी ख़्वाहिश ख़ूबसूरती से पूरी हो,
                  आदित्य!
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCakeClick}
                    className="rounded-full border border-[#e5c07b]/40 bg-[#e5c07b]/15 px-4 py-2 text-xs font-medium text-[#f5e2ba] transition hover:bg-[#e5c07b]/25"
                  >
                    और कॉन्फेटी बरसाएँ
                  </button>
                  <button
                    id="relight-candles-btn"
                    type="button"
                    onClick={handleRelight}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#d4d4d8] transition hover:border-[#e5c07b]/40 hover:text-[#f8f6f2]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>मोमबत्तियाँ फिर जलाएँ</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
