import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../data/store';
import { SafeImage } from './SafeImage';

export function Hero() {
  const { hero, locationLabel } = STORE_CONFIG;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#1B2A3D] bg-[#020508]"
    >
      {/* Restrained cold light-blue ambient glow matching the EP cover lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[680px] opacity-40"
        style={{
          background:
            'radial-gradient(circle at 65% 35%, rgba(86, 204, 242, 0.22) 0%, rgba(2, 5, 8, 0) 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-xs font-medium text-[#56CCF2] tracking-[0.08em]">
                {hero.kicker}
              </p>

              <h1
                className="font-display font-bold text-[#F0F6FC] leading-[1.03] tracking-[-0.03em] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
              >
                {hero.title}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#8FA6BC] max-w-[46ch]">
                {hero.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href="#tienda"
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#020508] bg-[#56CCF2] hover:bg-[#7ED8F7] rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href="#sobre-mi"
                  className="text-sm font-medium text-[#F0F6FC] border-b border-[#56CCF2]/60 hover:border-[#56CCF2] hover:text-[#56CCF2] pb-0.5 transition-colors whitespace-nowrap shrink-0"
                >
                  {hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#1B2A3D] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#8FA6BC]">
              <span>{locationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{STORE_CONFIG.shippingTimeEstimate}</span>
            </div>
          </div>

          {/* Right cover art column — square frame so the entire EP artwork displays uncropped */}
          <div className="lg:col-span-6 flex flex-col lg:items-end">
            <div className="w-full max-w-[520px]">
              <div className="relative aspect-square w-full bg-[#020508] rounded-lg overflow-hidden border border-[#1B2A3D] shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                <SafeImage
                  src={hero.image}
                  alt={hero.imageAlt}
                  loading="eager"
                  fallbackTitle={`${STORE_CONFIG.brandName} — ${STORE_CONFIG.epTitle}`}
                  className="w-full h-full object-contain bg-[#020508]"
                />
              </div>
              <p className="mt-3 text-xs text-[#8FA6BC] flex items-center justify-between gap-4">
                <span>{hero.caption}</span>
                <span className="hidden sm:inline tabular-nums text-[#56CCF2]/90">
                  EP · 2026
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
