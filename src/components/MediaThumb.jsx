import { useState } from 'react';
import { Film, Mic, Sparkles } from 'lucide-react';

export default function MediaThumb({ item, className = '' }) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <img
        src={item.image}
        alt={`${item.title} — ${item.subtitle}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${className}`}
      />
    );
  }

  if (item.visualType === 'podcast') {
    return (
      <div className={`relative w-full h-full bg-[#0C0B12] overflow-hidden flex items-center justify-center ${className}`}>
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(124, 0, 245, 0.34), transparent 60%), radial-gradient(circle at 75% 75%, rgba(16, 185, 129, 0.16), transparent 55%)',
          }}
        />
        <svg
          viewBox="0 0 320 240"
          className="relative w-full h-full opacity-90"
          aria-hidden="true"
        >
          <g stroke="#7C00F5" strokeWidth="3" strokeLinecap="round" opacity="0.65">
            {[28, 42, 56, 70, 84, 98, 112, 126, 140, 154, 168, 182, 196, 210, 224, 238, 252, 266, 280, 292].map(
              (x, idx) => {
                const heights = [18, 36, 52, 28, 72, 92, 46, 84, 108, 64, 98, 76, 40, 88, 62, 34, 54, 44, 26, 18];
                const h = heights[idx % heights.length];
                return <line key={x} x1={x} y1={120 - h / 2} x2={x} y2={120 + h / 2} />;
              }
            )}
          </g>
          <line x1="20" y1="120" x2="300" y2="120" stroke="#F4F4F6" strokeOpacity="0.18" strokeWidth="1" />
        </svg>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-mono text-zinc-300/80">
          <Mic className="w-3.5 h-3.5 text-[#A855F7]" />
          <span>48kHz · -14 LUFS</span>
        </div>
      </div>
    );
  }

  if (item.visualType === 'logo') {
    return (
      <div className={`relative w-full h-full bg-[#09090D] overflow-hidden flex items-center justify-center ${className}`}>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(124, 0, 245, 0.36), transparent 62%), linear-gradient(135deg, #07070A 0%, #140826 100%)',
          }}
        />
        <svg viewBox="0 0 320 240" className="relative w-full h-full" aria-hidden="true">
          <rect
            x="84"
            y="44"
            width="152"
            height="152"
            rx="24"
            fill="none"
            stroke="#7C00F5"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            transform="rotate(14 160 120)"
          />
          <rect
            x="98"
            y="58"
            width="124"
            height="124"
            rx="18"
            fill="none"
            stroke="#E4E4E7"
            strokeOpacity="0.22"
            strokeWidth="1.25"
            transform="rotate(-8 160 120)"
          />
          <polygon
            points="160,64 212,156 108,156"
            fill="none"
            stroke="#A855F7"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-mono text-zinc-300/80">
          <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" />
          <span>60fps · ProRes 4444</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#111115] flex flex-col items-center justify-center gap-2 p-6 text-center ${className}`}>
      <Film className="w-8 h-8 text-[#7C00F5]" />
      <span className="font-display text-lg font-bold tracking-wide uppercase text-zinc-200">
        {item.title}
      </span>
    </div>
  );
}
