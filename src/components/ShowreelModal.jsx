import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import MediaThumb from './MediaThumb';

function formatTimecode(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, '0');
  const secs = String(safe % 60).padStart(2, '0');
  const frames = String(Math.floor((seconds % 1) * 24)).padStart(2, '0');
  return `00:${mins}:${secs}:${frames}`;
}

export default function ShowreelModal({ project, onClose, onBookSimilar }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!project) return;
    setElapsed(0);
    setIsPlaying(true);
  }, [project]);

  useEffect(() => {
    if (!project || !isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.1;
        if (next >= project.durationSeconds) {
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [project, isPlaying]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const progress = project ? Math.min(100, (elapsed / project.durationSeconds) * 100) : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showreel-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#0D0D12] border border-white/12 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-xs text-zinc-400">
                  {project.category} · {project.client} · {project.year}
                </p>
                <h2
                  id="showreel-modal-title"
                  className="font-display text-2xl font-bold uppercase tracking-wide text-white truncate"
                >
                  {project.subtitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video preview"
                className="w-10 h-10 inline-flex items-center justify-center text-zinc-300 hover:text-white border border-white/10 hover:border-white/30 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C00F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Cinema Video Viewport */}
            <div className="relative aspect-video bg-black overflow-hidden select-none">
              <div
                className={`w-full h-full transition-transform duration-1000 ease-linear ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              >
                <MediaThumb item={project} />
              </div>

              {/* Subtle cinematic scrim for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35 pointer-events-none" />

              {/* Top-left Timecode Readout */}
              <div className="absolute top-4 left-4 font-mono text-xs tabular-nums text-white/90 bg-black/65 px-2.5 py-1 border border-white/10">
                {formatTimecode(elapsed)} / {formatTimecode(project.durationSeconds)}
              </div>

              {/* Center Play/Pause Overlay Button */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                className="absolute inset-0 flex items-center justify-center group cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`w-16 h-16 rounded-full flex items-center justify-center bg-white/95 text-[#050505] shadow-lg transition-all duration-200 ${
                    isPlaying
                      ? 'opacity-0 group-hover:opacity-95 scale-95 group-hover:scale-100'
                      : 'opacity-100 scale-100'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  )}
                </span>
              </button>

              {/* Bottom Playback Controls */}
              <div className="absolute bottom-0 inset-x-0 px-5 pb-4 pt-6 space-y-3">
                {/* Timeline Scrubber */}
                <input
                  type="range"
                  min={0}
                  max={project.durationSeconds}
                  step={0.1}
                  value={elapsed}
                  aria-label="Seek timeline"
                  onChange={(e) => setElapsed(Number(e.target.value))}
                  className="w-full h-1.5 accent-[#7C00F5] cursor-pointer bg-white/25 rounded-none"
                />

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-9 h-9 inline-flex items-center justify-center text-white hover:text-[#C49BFF] transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setElapsed((prev) => Math.max(0, prev - 5))}
                      aria-label="Rewind 5 seconds"
                      className="w-9 h-9 inline-flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setElapsed((prev) => Math.min(project.durationSeconds, prev + 5))
                      }
                      aria-label="Skip forward 5 seconds"
                      className="w-9 h-9 inline-flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setElapsed(0)}
                      aria-label="Restart cut"
                      className="w-9 h-9 inline-flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                      className="w-9 h-9 inline-flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Subtle progress percentage & software readout */}
                  <div className="hidden sm:flex items-center gap-3 text-xs font-mono tabular-nums text-zinc-300">
                    <span>{project.software}</span>
                    <span aria-hidden="true">·</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Breakdown */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <p className="text-sm leading-relaxed text-zinc-300">{project.description}</p>
                <ul className="space-y-2.5">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6 md:border-l md:border-white/10 md:pl-6">
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-xs text-zinc-500 block">Performance</span>
                    <span className="font-semibold text-white font-mono tabular-nums">
                      {project.views} · {project.retention}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 block">Runtime</span>
                    <span className="font-mono tabular-nums text-zinc-200">
                      {project.durationLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 block">Pipeline</span>
                    <span className="text-zinc-200">{project.software}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookSimilar(project.category);
                  }}
                  className="w-full py-3 px-4 bg-[#7C00F5] hover:bg-[#8E1CFF] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Book Similar Edit
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
