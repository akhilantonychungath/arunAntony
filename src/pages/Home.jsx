import { useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import MediaThumb from '../components/MediaThumb';
import {
  ASSETS,
  EDITOR_PROFILE,
  IMPACT_METRICS,
  PORTFOLIO_ITEMS,
  SPECIALTIES,
  TESTIMONIALS,
  TOOLSTACK,
} from '../data/portfolioData';

export default function Home({ onNavigate, onOpenProject, onSelectCategory }) {
  const carouselRef = useRef(null);
  const [portraitError, setPortraitError] = useState(false);
  const [quickName, setQuickName] = useState('');
  const [quickInterest, setQuickInterest] = useState('');
  const [quickSubmitted, setQuickSubmitted] = useState(false);

  const featuredTestimonials = TESTIMONIALS.filter((t) => t.featured);

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({
      left: direction * 360,
      behavior: 'smooth',
    });
  };

  const handleQuickConsult = (e) => {
    e.preventDefault();
    if (!quickName.trim() || !quickInterest.trim()) return;
    setQuickSubmitted(true);
    setQuickName('');
    setQuickInterest('');
  };

  return (
    <div className="bg-[#050505]">
      {/* HERO BANNER — Reference Layout with Neon Lightning & Always-Bouncing 3D Icons */}
      <section className="relative overflow-hidden hero-banner-bg border-b border-white/[0.08]">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 pt-10 sm:pt-14 lg:pt-16 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end min-h-[520px] lg:min-h-[600px]">
            {/* Left Column: Arun Antony Kicker, Bold Headline, Tagline, Solid Purple CTA */}
            <div className="lg:col-span-6 flex flex-col justify-center self-center pb-8 lg:pb-16 z-10">
              <div className="inline-block w-fit mb-5">
                <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-zinc-200">
                  {EDITOR_PROFILE.name}
                </p>
                <div className="mt-2 h-[2px] w-40 spectrum-rule" aria-hidden="true" />
              </div>

              <h1
                className="font-display font-extrabold uppercase text-white tracking-tight leading-[0.92] text-balance"
                style={{ fontSize: 'clamp(3.25rem, 6.4vw, 5.75rem)' }}
              >
                Professional
                <br />
                Video Editor
              </h1>

              <p className="mt-5 text-base sm:text-lg text-zinc-200 max-w-md leading-relaxed">
                Making Your Videos Look More Cool.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-w-[210px] px-10 py-4 bg-[#6F00D6] hover:bg-[#820BFF] active:scale-[0.98] text-white text-sm font-bold uppercase tracking-[0.14em] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Let&apos;s Talk
                </button>

                <button
                  type="button"
                  onClick={() => onOpenProject(PORTFOLIO_ITEMS[0])}
                  className="inline-flex items-center gap-2.5 px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C00F5]"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#C084FC]" />
                  <span>Watch Showreel</span>
                </button>
              </div>
            </div>

            {/* Right Column: Arun Antony B&W Transparent RGBA Cutout (front) + Thunder Effect (behind) + Bouncing 3D Icons */}
            <div className="lg:col-span-6 relative flex items-end justify-center self-end">
              <div className="relative w-full max-w-[560px] xl:max-w-[660px] h-[420px] sm:h-[500px] lg:h-[560px] flex items-end justify-center">
                {/* Left Thunder Effect strictly BEHIND Arun Antony (z-0), outer edges smoothly dissolved */}
                <img
                  src={ASSETS.thunderEffect}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="hero-lightning absolute -left-4 sm:-left-10 bottom-10 sm:bottom-14 z-0 w-[60%] sm:w-[58%] max-w-[380px] object-contain -scale-x-100 mix-blend-screen contrast-125 brightness-95 pointer-events-none select-none"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 56% 52% at 36% 52%, #000 18%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.18) 74%, transparent 92%)',
                    maskImage:
                      'radial-gradient(ellipse 56% 52% at 36% 52%, #000 18%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.18) 74%, transparent 92%)',
                  }}
                />

                {/* Right Thunder Effect strictly BEHIND Arun Antony (z-0), outer edges smoothly dissolved */}
                <img
                  src={ASSETS.thunderEffect}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="hero-lightning absolute -right-4 sm:-right-10 bottom-10 sm:bottom-14 z-0 w-[60%] sm:w-[58%] max-w-[380px] object-contain mix-blend-screen contrast-125 brightness-95 pointer-events-none select-none"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 56% 52% at 36% 52%, #000 18%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.18) 74%, transparent 92%)',
                    maskImage:
                      'radial-gradient(ellipse 56% 52% at 36% 52%, #000 18%, rgba(0,0,0,0.72) 48%, rgba(0,0,0,0.18) 74%, transparent 92%)',
                  }}
                />

                {/* Arun Antony Transparent RGBA Cutout strictly OVER the thunder (z-10) */}
                <div className="relative z-10 w-[300px] sm:w-[380px] lg:w-[430px] h-[96%] flex items-end justify-center">
                  {!portraitError ? (
                    <img
                      src={ASSETS.heroPortrait}
                      alt="Arun Antony — Professional Video Editor"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-contain object-bottom grayscale contrast-125 brightness-95"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-black text-zinc-300 font-display text-3xl uppercase">
                      Arun Antony · Video Editor
                    </div>
                  )}
                </div>

                {/* Large Always-Bouncing 3D Extruded Premiere Pro (Pr) Cube — Top Left */}
                <div
                  aria-hidden="true"
                  className="hero-bounce-pr tool-cube-pr absolute top-10 sm:top-12 left-2 sm:left-4 lg:left-0 z-20 w-18 h-18 sm:w-22 sm:h-22 lg:w-24 lg:h-24 rounded-2xl flex items-center justify-center pointer-events-none select-none"
                >
                  <span className="font-sans text-3xl sm:text-4xl font-extrabold text-[#F3D8FF] tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                    Pr
                  </span>
                </div>

                {/* Always-Bouncing 3D Extruded After Effects (Ae) Cube — Top Right */}
                <div
                  aria-hidden="true"
                  className="hero-bounce-ae tool-cube-ae absolute top-16 sm:top-20 right-2 sm:right-4 lg:right-0 z-20 w-15 h-15 sm:w-18 sm:h-18 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center pointer-events-none select-none"
                >
                  <span className="font-sans text-2xl sm:text-3xl font-extrabold text-[#E9D5FF] tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                    Ae
                  </span>
                </div>

                {/* Always-Bouncing 3D DaVinci Resolve (Dr) Cube — Lower Left */}
                <div
                  aria-hidden="true"
                  className="hero-bounce-dr tool-cube-dr absolute bottom-16 sm:bottom-20 left-3 sm:left-6 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center pointer-events-none select-none"
                >
                  <span className="font-sans text-base sm:text-lg font-extrabold text-[#6EE7B7] tracking-tight">
                    Dr
                  </span>
                </div>

                {/* Always-Bouncing 3D Adobe Audition (Au) Cube — Lower Right */}
                <div
                  aria-hidden="true"
                  className="hero-bounce-au tool-cube-au absolute bottom-12 sm:bottom-16 right-3 sm:right-6 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center pointer-events-none select-none"
                >
                  <span className="font-sans text-base sm:text-lg font-extrabold text-[#F9A8D4] tracking-tight">
                    Au
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Quantitative Metrics Strip cleanly beneath Hero Banner */}
      <section className="bg-[#050505] border-b border-white/[0.07]">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-zinc-200">{metric.label}</p>
                <p className="text-xs text-zinc-500">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT ME SECTION — Subtle Color-Grading Wheel Backdrop */}
      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
          style={{ backgroundImage: `url(${ASSETS.studioGrading})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/75 to-[#050505] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-24 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            About Me
          </h2>
          <div className="mt-3 mx-auto h-[2px] w-44 spectrum-rule" aria-hidden="true" />

          <p className="mt-8 text-base md:text-lg leading-relaxed text-zinc-300 max-w-3xl mx-auto">
            {EDITOR_PROFILE.aboutLead}
          </p>

          {/* Horizontal Specialty Strip matching template (clean unboxed interactive buttons) */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            {SPECIALTIES.map((spec, index) => (
              <div key={spec.id} className="inline-flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectCategory(spec.id)}
                  className="text-sm md:text-base font-medium text-zinc-100 hover:text-[#C49BFF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {spec.title}
                </button>
                {index < SPECIALTIES.length - 1 && (
                  <span aria-hidden="true" className="text-zinc-600 select-none">
                    ·
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C49BFF] hover:text-white transition-colors cursor-pointer"
            >
              <span>Explore Arun Antony&apos;s Full Workflow &amp; Toolstack</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* EDITING TOOLS SECTION — Arun Antony's Core Post-Production Suite */}
      <section className="relative border-b border-white/[0.07]">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
                Editing Tools
              </h2>
              <div className="mt-3 h-[2px] w-48 spectrum-rule" aria-hidden="true" />
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Industry-standard post-production software Arun Antony uses daily for narrative
              pacing, VFX, cinema color grading, and broadcast audio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOOLSTACK.map((tool) => (
              <article
                key={tool.code}
                className="p-6 bg-[#0C0C11] border border-white/[0.08] hover:border-[#7C00F5]/60 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center font-sans text-lg font-bold border"
                    style={{
                      backgroundColor: tool.bg,
                      borderColor: tool.border,
                      color: tool.accent,
                    }}
                  >
                    {tool.code}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{tool.name}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{tool.role}</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-zinc-300 border-t border-white/[0.07] pt-4">
                  {tool.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MY BEST EDITS SECTION — Template Horizontal Carousel */}
      <section className="relative border-b border-white/[0.07]">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
                My Best Edits
              </h2>
              <div className="mt-3 h-[2px] w-48 sm:w-64 spectrum-rule" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll edits left"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/15 text-zinc-300 hover:text-white hover:border-[#7C00F5] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll edits right"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/15 text-zinc-300 hover:text-white hover:border-[#7C00F5] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="ml-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-zinc-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4 text-[#A855F7]" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 sm:gap-7 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PORTFOLIO_ITEMS.map((item) => (
              <article
                key={item.id}
                className="snap-start shrink-0 w-[82vw] sm:w-[340px] lg:w-[380px] xl:w-[410px] group"
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(item)}
                  aria-label={`Play ${item.title}: ${item.subtitle}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C00F5]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#111115] border border-white/10">
                    <MediaThumb item={item} />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors duration-200" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full bg-white text-[#050505] flex items-center justify-center shadow-xl transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 text-center space-y-1.5">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-white group-hover:text-[#C49BFF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {item.views} · {item.durationLabel} · {item.client}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION — Signature Bold Purple Cards */}
      <section className="relative border-b border-white/[0.07]">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-24">
          <div className="text-center mb-12 md:mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
              Testimonials
            </h2>
            <div className="mt-3 mx-auto h-[2px] w-48 spectrum-rule" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTestimonials.map((item) => (
              <article
                key={item.id}
                className="bg-[#7C00F5] p-9 flex flex-col items-center justify-between text-center min-h-[300px] transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-wider text-white">
                    {item.shortName}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-purple-100/90">
                    {item.role} · {item.company}
                  </p>
                </div>

                <p className="my-6 text-sm md:text-[15px] leading-relaxed text-white/95">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <p className="text-xs font-mono tabular-nums text-purple-100/90 border-t border-white/20 pt-4 w-full">
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('testimonials')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <span>Read All Client Stories</span>
              <ArrowRight className="w-4 h-4 text-[#A855F7]" />
            </button>
          </div>
        </div>
      </section>

      {/* QUICK CONSULTATION STRIP — Matching Template Bottom Section */}
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-24">
        <div className="w-full">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            I Am Ready To Consult You
          </h2>
          <div className="mt-3 h-[2px] w-56 sm:w-72 spectrum-rule" aria-hidden="true" />

          {quickSubmitted ? (
            <div className="mt-10 p-6 bg-[#111115] border border-[#7C00F5]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Inquiry received — Arun Antony will reply within 12 hours.
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">
                    Need to share footage links or pick a retainer package? Continue on the full
                    contact page.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuickSubmitted(false)}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C49BFF] hover:text-white cursor-pointer whitespace-nowrap"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleQuickConsult}
              className="mt-10 flex flex-col lg:flex-row lg:items-center gap-5"
            >
              <label className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
                <span className="text-sm text-zinc-300 whitespace-nowrap">My Name Is</span>
                <input
                  type="text"
                  required
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-[#0D0D12] border border-white/15 focus:border-[#7C00F5] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
                <span className="text-sm text-zinc-300 whitespace-nowrap">I Am Interested In</span>
                <input
                  type="text"
                  required
                  value={quickInterest}
                  onChange={(e) => setQuickInterest(e.target.value)}
                  placeholder="YouTube edit, Reels, Vlog..."
                  className="w-full bg-[#0D0D12] border border-white/15 focus:border-[#7C00F5] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
                />
              </label>

              <button
                type="submit"
                className="w-full lg:w-auto px-9 py-3.5 bg-[#7C00F5] hover:bg-[#8E1CFF] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-[0.16em] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                Send
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
