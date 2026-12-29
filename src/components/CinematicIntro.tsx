import React, { useEffect, useState } from 'react';

interface CinematicIntroProps {
  brokerName: string;
  creci: string;
  onComplete: () => void;
}

/**
 * 6-second open-canvas GPU-composited architectural intro drawing Maringá's iconic
 * conical Cathedral spire, contemporary skyline towers, and luxury residence lines,
 * followed by a crisp transform curtain reveal for Leonardo Roncolato.
 */
export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  brokerName,
  creci,
  onComplete,
}) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(() => {
        setIsExiting(true);
        window.setTimeout(onComplete, 280);
      }, 900);
      return () => window.clearTimeout(quickTimer);
    }

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 5400);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 6000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    window.setTimeout(onComplete, 320);
  };

  return (
    <div
      role="presentation"
      aria-label={`Abertura cinematográfica ${brokerName}`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A1628] bg-arch-grid-dark select-none transition-opacity duration-500 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(31,78,140,0.36) 0%, rgba(10,22,40,0) 62%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-center">
        {/* Maringá Cathedral Spire + Modern Luxury Skyline Architectural Elevation */}
        <svg
          viewBox="0 0 1200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[1080px] h-auto"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="maringaSpireGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D8B46E" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#1F4E8C" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="towerGlassWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B74C4" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0A1628" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Soft Interior Architectural Glow Wash */}
          <g
            className="intro-wash"
            style={{ ['--wash-delay' as string]: '2.1s', ['--wash-dur' as string]: '1.2s' }}
          >
            <polygon
              points="600,56 516,342 684,342"
              fill="url(#maringaSpireGlow)"
            />
            <rect x="242" y="182" width="110" height="160" fill="url(#towerGlassWash)" />
            <rect x="846" y="166" width="118" height="176" fill="url(#towerGlassWash)" />
          </g>

          {/* 1. Horizon Base & Urban Boulevard Perspective */}
          <path
            pathLength={1}
            d="M 40 342 L 1160 342 M 180 356 L 1020 356 M 320 370 L 880 370"
            stroke="#C49A52"
            strokeWidth="1.25"
            strokeOpacity="0.65"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0s', ['--draw-dur' as string]: '1.2s' }}
          />

          {/* 2. Iconic Maringá Conical Cathedral Spire */}
          <path
            pathLength={1}
            d="M 600 32 L 600 56 M 591 41 L 609 41 M 600 56 L 512 342 M 600 56 L 688 342 M 600 56 L 552 342 M 600 56 L 648 342 M 546 226 L 654 226 M 528 286 L 672 286 M 566 342 L 566 310 L 600 284 L 634 310 L 634 342"
            stroke="#D8B46E"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0.25s', ['--draw-dur' as string]: '1.7s' }}
          />

          {/* 3. Left Luxury High-Rise Towers & Contemporary Cantilever House */}
          <path
            pathLength={1}
            d="M 105 342 L 105 268 L 222 268 L 222 342 M 92 268 L 236 268 L 236 280 L 92 280 Z M 132 280 L 132 342 M 188 280 L 188 342 M 242 342 L 242 182 L 352 182 L 352 342 M 268 182 L 268 342 M 297 182 L 297 342 M 326 182 L 326 342 M 242 222 L 352 222 M 242 262 L 352 262 M 242 302 L 352 302 M 374 342 L 374 228 L 468 214 L 468 342 M 398 225 L 398 342 M 436 220 L 436 342"
            stroke="#E2E8F0"
            strokeWidth="1.25"
            strokeOpacity="0.88"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0.7s', ['--draw-dur' as string]: '1.65s' }}
          />

          {/* 4. Right Modern Residential Towers & Pavilion */}
          <path
            pathLength={1}
            d="M 732 342 L 732 214 L 826 228 L 826 342 M 764 220 L 764 342 M 798 225 L 798 342 M 846 342 L 846 166 L 964 166 L 964 342 M 846 196 L 964 196 M 846 232 L 964 232 M 846 268 L 964 268 M 846 304 L 964 304 M 885 166 L 885 342 M 925 166 L 925 342 M 982 342 L 982 256 L 1102 256 L 1102 342 M 970 256 L 1114 256 L 1114 267 L 970 267 Z M 1014 267 L 1014 342 M 1068 267 L 1068 342"
            stroke="#E2E8F0"
            strokeWidth="1.25"
            strokeOpacity="0.88"
            strokeLinejoin="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '0.95s', ['--draw-dur' as string]: '1.65s' }}
          />

          {/* 5. Royal Blue Accent Diagonal Lines */}
          <path
            pathLength={1}
            d="M 480 342 L 512 246 M 720 342 L 688 246 M 120 342 L 1080 342"
            stroke="#3B74C4"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="intro-stroke"
            style={{ ['--draw-delay' as string]: '1.5s', ['--draw-dur' as string]: '1.5s' }}
          />
        </svg>

        {/* Broker Name Reveal via Pure GPU Transform Curtain */}
        <div className="mt-4 sm:mt-6 text-center relative max-w-4xl w-full flex flex-col items-center">
          <div className="relative inline-block overflow-hidden py-1 px-2">
            <h1
              className="font-display font-semibold tracking-[-0.03em] text-white whitespace-nowrap"
              style={{ fontSize: 'clamp(2.1rem, 5.8vw, 4.7rem)', lineHeight: 1.06 }}
            >
              {brokerName}
            </h1>
            <div
              className="intro-ink-curtain pointer-events-none absolute inset-0 bg-[#0A1628] flex items-center"
              aria-hidden="true"
            >
              <div className="w-[2px] h-[78%] bg-gradient-to-b from-transparent via-[#D8B46E] to-transparent" />
            </div>
          </div>

          <svg
            viewBox="0 0 460 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-56 sm:w-80 h-auto -mt-1"
            aria-hidden="true"
          >
            <path
              pathLength={1}
              d="M 20 18 C 110 8, 220 10, 310 14 C 370 16, 415 11, 444 6"
              stroke="#C49A52"
              strokeWidth="2"
              strokeLinecap="round"
              className="intro-stroke"
              style={{ ['--draw-delay' as string]: '2.4s', ['--draw-dur' as string]: '1.7s' }}
            />
          </svg>

          <div
            className="intro-wash mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#CBD5E1] font-medium"
            style={{ ['--wash-delay' as string]: '3.3s', ['--wash-dur' as string]: '0.8s' }}
          >
            <span>Vendas de Imóveis</span>
            <span className="text-[#D8B46E]" aria-hidden="true">·</span>
            <span>Maringá - PR</span>
            <span className="text-[#D8B46E]" aria-hidden="true">·</span>
            <span className="text-white font-semibold">{creci}</span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Line & Skip Action */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
        <div className="intro-progress-bar h-full w-full bg-gradient-to-r from-[#1F4E8C] via-[#D8B46E] to-[#1F4E8C]" />
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="btn-fx absolute bottom-5 right-5 sm:bottom-6 sm:right-8 z-20 rounded-full bg-white/10 border border-white/25 text-[11px] uppercase tracking-[0.2em] text-white/90 hover:bg-white hover:text-[#0A1628] px-5 py-2.5 cursor-pointer"
      >
        Pular abertura
      </button>
    </div>
  );
};
