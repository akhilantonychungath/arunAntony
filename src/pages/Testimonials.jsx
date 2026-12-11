import { ArrowRight } from 'lucide-react';
import { IMPACT_METRICS, TESTIMONIALS } from '../data/portfolioData';

export default function Testimonials({ onNavigate }) {
  const featured = TESTIMONIALS.slice(0, 3);
  const additional = TESTIMONIALS.slice(3);

  return (
    <div className="bg-[#050505]">
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 md:py-20">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C49BFF]">
            Client Proof · Verified Outcomes
          </p>
          <h1
            className="mt-2 font-display font-extrabold uppercase text-white tracking-tight leading-none"
            style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}
          >
            Testimonials
          </h1>
          <div className="mt-3 mx-auto h-[2px] w-48 spectrum-rule" aria-hidden="true" />
          <p className="mt-5 text-sm md:text-base text-zinc-400 leading-relaxed">
            Creators, agency founders, and documentary channels who trust Arun Antony with their
            flagship
            video pipelines.
          </p>
        </div>

        {/* Signature 3-Column Bold Purple Testimonial Cards from Template */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((item) => (
            <article
              key={item.id}
              className="bg-[#7C00F5] p-10 flex flex-col items-center justify-between text-center min-h-[320px] transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <h2 className="font-display text-3xl font-extrabold uppercase tracking-wider text-white">
                  {item.shortName}
                </h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-purple-100/90">
                  {item.role} · {item.company}
                </p>
              </div>

              <p className="my-6 text-sm md:text-[15px] leading-relaxed text-white/95">
                &ldquo;{item.quote}&rdquo;
              </p>

              <p className="text-xs font-mono tabular-nums text-purple-100 border-t border-white/25 pt-4 w-full">
                {item.outcome}
              </p>
            </article>
          ))}
        </div>

        {/* Supporting Client Reviews in Sleek Dark Editorial Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {additional.map((item) => (
            <article
              key={item.id}
              className="bg-[#0D0D12] border border-white/10 p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="text-xs text-zinc-400">
                  {item.role} · {item.company}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {item.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <p className="text-xs font-mono tabular-nums text-[#C49BFF] border-t border-white/[0.08] pt-4">
                {item.outcome}
              </p>
            </article>
          ))}
        </div>

        {/* Adjacent Quantitative Proof Strip */}
        <div className="mt-20 py-12 border-t border-b border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-200">{metric.label}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{metric.context}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-[#0D0D12] border border-white/10 p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-white">
              Ready To Level Up Your Next Release?
            </h2>
            <p className="mt-2 text-sm text-zinc-400 max-w-xl">
              Share your channel link and target upload schedule. Arun Antony responds with a custom
              sample
              cut plan and transparent monthly pricing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#7C00F5] hover:bg-[#8E1CFF] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Start A Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
