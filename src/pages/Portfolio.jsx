import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import MediaThumb from '../components/MediaThumb';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Cash Cow', 'Reel', 'Vlog', 'Color Grading', 'Podcast', 'Logo Animation'];

export default function Portfolio({ initialCategory = 'All', onOpenProject, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const spotlight = filteredItems[0] || PORTFOLIO_ITEMS[0];

  return (
    <div className="bg-[#050505]">
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 md:py-20">
        {/* Header & Interactive Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C49BFF]">
              Selected Works · Arun Antony
            </p>
            <h1
              className="mt-2 font-display font-extrabold uppercase text-white tracking-tight leading-none"
              style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}
            >
              My Best Edits
            </h1>
            <div className="mt-3 h-[2px] w-56 spectrum-rule" aria-hidden="true" />
          </div>

          <div
            role="tablist"
            aria-label="Filter edits by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#0D0D12] p-1.5 border border-white/10"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#7C00F5] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Spotlight Cut */}
        {spotlight && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#0C0C11] border border-white/10 overflow-hidden">
            <button
              type="button"
              onClick={() => onOpenProject(spotlight)}
              aria-label={`Play featured cut: ${spotlight.subtitle}`}
              className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[380px] overflow-hidden group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C00F5]"
            >
              <MediaThumb item={spotlight} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-20 h-20 rounded-full bg-white text-[#050505] flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-110">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </span>
              </div>
              <div className="absolute bottom-5 left-5 font-mono text-xs tabular-nums text-white/90 bg-black/70 px-3 py-1.5 border border-white/15">
                Featured Cut · {spotlight.durationLabel}
              </div>
            </button>

            <div className="lg:col-span-5 p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs text-zinc-400">
                  {spotlight.category} · {spotlight.client} · {spotlight.year}
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-white text-balance">
                  {spotlight.subtitle}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {spotlight.description}
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-6 pt-5 border-t border-white/10 text-xs font-mono tabular-nums text-zinc-300">
                  <span>{spotlight.views}</span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlight.retention}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenProject(spotlight)}
                    className="px-6 py-3 bg-[#7C00F5] hover:bg-[#8E1CFF] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Play Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="px-5 py-3 border border-white/15 hover:border-white/35 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-200 hover:text-white transition-colors cursor-pointer"
                  >
                    Request Similar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Filtered Grid */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#0B0B10] border border-white/[0.08] hover:border-[#7C00F5]/65 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenProject(item)}
                aria-label={`Open ${item.subtitle}`}
                className="relative aspect-[4/3] w-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C00F5]"
              >
                <MediaThumb item={item} />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-white text-[#050505] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 font-mono text-xs tabular-nums bg-black/75 text-white px-2 py-0.5">
                  {item.durationLabel}
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400">
                    {item.category} · {item.client}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#C49BFF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono tabular-nums">
                    {item.views} · {item.retention}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(item)}
                    className="inline-flex items-center gap-1 text-[#C49BFF] hover:text-white font-semibold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    <span>Watch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
