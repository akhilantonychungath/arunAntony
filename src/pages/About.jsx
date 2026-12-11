import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ASSETS,
  EDITOR_PROFILE,
  IMPACT_METRICS,
  SPECIALTIES,
  TOOLSTACK,
  WORKFLOW_STEPS,
} from '../data/portfolioData';

export default function About({ onNavigate, onSelectCategory }) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <div className="bg-[#050505]">
      {/* Page Hero with subtle Color-Wheel Studio Atmosphere */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-22 pointer-events-none"
          style={{ backgroundImage: `url(${ASSETS.studioGrading})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/85 to-[#050505] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 sm:py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C49BFF]">
                {EDITOR_PROFILE.fullName} · {EDITOR_PROFILE.location}
              </p>
              <h1
                className="mt-3 font-display font-extrabold uppercase text-white tracking-tight leading-[0.98] text-balance"
                style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}
              >
                About Arun Antony &amp; The Editing Craft
              </h1>
              <div className="mt-4 h-[2px] w-56 spectrum-rule" aria-hidden="true" />

              <p className="mt-7 text-base md:text-lg leading-relaxed text-zinc-200 max-w-2xl">
                {EDITOR_PROFILE.aboutLead}
              </p>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-zinc-400 max-w-2xl">
                {EDITOR_PROFILE.aboutExtended}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-7 py-3.5 bg-[#7C00F5] hover:bg-[#8E1CFF] text-white text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  Explore Best Edits
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 border border-white/15 hover:border-white/40 text-zinc-200 hover:text-white text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  Book A Consultation
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[340px] bg-[#0D0D12] border border-white/10 overflow-hidden relative">
                {!portraitError ? (
                  <img
                    src={ASSETS.heroPortrait}
                    alt="Arun Antony — Professional Video Editor"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top grayscale contrast-125 brightness-95"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-400">
                    Arun Antony Studio
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                  <p className="text-xs text-zinc-400">Availability</p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {EDITOR_PROFILE.availability}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="mt-14 pt-10 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_METRICS.map((item) => (
              <div key={item.label}>
                <p className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-zinc-200 font-medium">{item.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{item.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Editing Disciplines */}
      <section className="border-b border-white/[0.08]">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-20">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-white">
              Core Specialties
            </h2>
            <div className="mt-2.5 h-[2px] w-40 spectrum-rule" aria-hidden="true" />
            <p className="mt-4 text-sm md:text-base text-zinc-400">
              Every format demands its own rhythm. Select any discipline to inspect matching
              projects from Arun Antony&apos;s portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SPECIALTIES.map((spec) => (
              <article
                key={spec.id}
                className="p-8 bg-[#0D0D12] border border-white/[0.09] hover:border-[#7C00F5]/60 transition-colors flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {spec.title}
                    </h3>
                    <span className="text-xs font-mono tabular-nums text-zinc-400 shrink-0">
                      {spec.turnaround}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{spec.summary}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-zinc-400">{spec.deliverables}</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(spec.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C49BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>See Edits</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Software Suite & Post-Production Pipeline */}
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Software Stack */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-white">
              Software Mastery
            </h2>
            <div className="mt-2.5 h-[2px] w-40 spectrum-rule" aria-hidden="true" />

            <div className="mt-8 space-y-5">
              {TOOLSTACK.map((tool) => (
                <div
                  key={tool.code}
                  className="p-5 bg-[#0D0D12] border border-white/[0.08] flex items-start gap-5"
                >
                  <div
                    className="w-12 h-12 shrink-0 flex items-center justify-center font-sans text-lg font-bold border"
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
                    <p className="text-xs text-zinc-400 mt-0.5">{tool.role}</p>
                    <p className="text-sm text-zinc-300 mt-2 leading-relaxed">{tool.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Editorial Workflow */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-white">
              Post-Production Pipeline
            </h2>
            <div className="mt-2.5 h-[2px] w-48 spectrum-rule" aria-hidden="true" />

            <div className="mt-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="py-6">
                  <h3 className="text-base font-semibold text-white">{item.step}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
