import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { EDITOR_PROFILE } from '../data/portfolioData';

const PROJECT_TYPES = [
  'Cash Cow Editing',
  'Reels / Shorts Package',
  'Travel / Documentary Vlog',
  'Color Grading',
  'Podcast Multi-Cam',
  'Logo Animation',
];

export default function Contact({ prefilledInterest = '' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(
    prefilledInterest || PROJECT_TYPES[0]
  );
  const [message, setMessage] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    if (!prefilledInterest) return;
    const matched = PROJECT_TYPES.find((item) =>
      item.toLowerCase().includes(prefilledInterest.toLowerCase())
    );
    if (matched) {
      setProjectType(matched);
    }
  }, [prefilledInterest]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      projectType,
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  return (
    <div className="bg-[#050505]">
      <section className="w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 py-14 md:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C49BFF]">
            Direct Booking · {EDITOR_PROFILE.availability}
          </p>
          <h1
            className="mt-2 font-display font-extrabold uppercase text-white tracking-tight leading-none"
            style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}
          >
            I Am Ready To Consult You
          </h1>
          <div className="mt-3 h-[2px] w-72 spectrum-rule" aria-hidden="true" />
          <p className="mt-5 text-sm md:text-base text-zinc-400 leading-relaxed">
            Tell Arun Antony about your footage, target turnaround, or monthly content goals. Every
            inquiry
            receives a direct response within 12 hours.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Consultation Form */}
          <div className="lg:col-span-7 bg-[#0C0C11] border border-white/10 p-8 md:p-10">
            {submittedData ? (
              <div className="py-10 space-y-6">
                <div className="w-12 h-12 bg-[#7C00F5]/20 border border-[#7C00F5] flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#C49BFF]" />
                </div>
                <div>
                  <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-white">
                    Consultation Brief Received
                  </h2>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                    Thanks, <span className="text-white font-semibold">{submittedData.name}</span>.
                    Arun Antony has logged your request for{' '}
                    <span className="text-[#C49BFF]">{submittedData.projectType}</span> and will
                    reply to <span className="text-white">{submittedData.email}</span> shortly.
                  </p>
                </div>
                <div className="p-4 bg-[#07070A] border border-white/10 text-xs text-zinc-400 leading-relaxed">
                  &ldquo;{submittedData.message}&rdquo;
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="px-6 py-3 bg-[#7C00F5] hover:bg-[#8E1CFF] text-white text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="block space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                      My Name Is
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Carter"
                      className="w-full bg-[#060609] border border-white/15 focus:border-[#7C00F5] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                      My Email Is
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="w-full bg-[#060609] border border-white/15 focus:border-[#7C00F5] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                {/* Project Scope Selector Buttons */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                    I Am Interested In
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`px-3 py-2.5 text-xs font-medium text-left border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#7C00F5] border-[#7C00F5] text-white'
                              : 'bg-[#060609] border-white/12 text-zinc-300 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                    Project Details &amp; Reference Links
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share episode count, video length, deadline, or reference channels..."
                    className="w-full bg-[#060609] border border-white/15 focus:border-[#7C00F5] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none transition-colors resize-y"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-3.5 bg-[#7C00F5] hover:bg-[#8E1CFF] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-[0.16em] transition-all cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Studio Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="p-6 bg-[#0C0C11] border border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-zinc-400">Phone / WhatsApp</p>
                    <p className="mt-1 text-sm font-mono tabular-nums text-white">
                      {EDITOR_PROFILE.phone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', EDITOR_PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="p-2 text-zinc-400 hover:text-white border border-white/10 hover:border-white/30 transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-6 bg-[#0C0C11] border border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <Mail className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Direct Email</p>
                    <p className="mt-1 text-sm text-white truncate">
                      {EDITOR_PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', EDITOR_PROFILE.email)}
                  aria-label="Copy email address"
                  className="p-2 text-zinc-400 hover:text-white border border-white/10 hover:border-white/30 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="p-6 bg-[#0C0C11] border border-white/10 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#A855F7] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-400">Studio Base</p>
                  <p className="mt-1 text-sm text-white">{EDITOR_PROFILE.location}</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Working remotely with creators across US, UK, Europe &amp; India timezones.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7 bg-[#7C00F5] text-white space-y-2">
              <p className="font-display text-2xl font-bold uppercase tracking-wide">
                Free 60-Second Trial Cut
              </p>
              <p className="text-sm text-purple-100 leading-relaxed">
                Planning an ongoing channel retainer? Mention your upload cadence in the brief and
                Arun Antony will edit a complimentary 60-second test sequence from your raw footage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
