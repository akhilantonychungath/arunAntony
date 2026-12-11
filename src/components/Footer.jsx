import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { EDITOR_PROFILE, NAV_ITEMS } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/[0.08]">
      {/* Subtle full-width spectrum edge line matching the template */}
      <div className="h-[2px] w-full spectrum-rule opacity-55" aria-hidden="true" />

      <div className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-10 md:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10">
          {/* Contact Details Row matching template */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 text-sm text-zinc-300">
              <a
                href={`tel:${EDITOR_PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#7C00F5] shrink-0" />
                <span className="font-mono tabular-nums">{EDITOR_PROFILE.phone}</span>
              </a>

              <span className="inline-flex items-center gap-2.5 text-zinc-300">
                <MapPin className="w-4 h-4 text-[#7C00F5] shrink-0" />
                <span>{EDITOR_PROFILE.location}</span>
              </span>

              <a
                href={`mailto:${EDITOR_PROFILE.email}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#7C00F5] shrink-0" />
                <span>{EDITOR_PROFILE.email}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-500">
              <span>
                &copy; {new Date().getFullYear()} {EDITOR_PROFILE.brand} · {EDITOR_PROFILE.fullName}
              </span>
              <span aria-hidden="true">·</span>
              <div className="flex flex-wrap items-center gap-5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Template-inspired Back to Top vertical control */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Go back to the top"
            className="self-start lg:self-center inline-flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-zinc-300 hover:text-white border border-white/10 hover:border-[#7C00F5] bg-[#0B0B0F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C00F5]"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>Go Back To The Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
