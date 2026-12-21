import { ArrowUpRight } from 'lucide-react';
import { STORE_CONFIG } from '../data/store';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const { about, contactEmail } = STORE_CONFIG;

  return (
    <section
      id="sobre-mi"
      className="border-t border-[#1B2A3D] bg-[#060B12]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 lg:py-24">
        <div
          id="edicion"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left EP visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative aspect-square w-full bg-[#020508] rounded-lg overflow-hidden border border-[#1B2A3D]">
              <SafeImage
                src={about.image}
                alt={about.imageAlt}
                fallbackTitle={about.kicker}
                className="w-full h-full object-contain bg-[#020508]"
              />
            </div>
            <p className="mt-3 text-xs text-[#8FA6BC]">{about.caption}</p>
          </div>

          {/* Right EP story and drop notes */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="text-xs font-medium text-[#56CCF2] tracking-[0.08em]">
                {about.kicker}
              </p>

              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#F0F6FC] text-balance">
                {about.title}
              </h2>

              <div className="space-y-4 text-[15px] leading-[1.7] text-[#8FA6BC] max-w-[60ch]">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Editorial numbered notes */}
            <div className="border-t border-[#1B2A3D] divide-y divide-[#1B2A3D]">
              {about.notes.map((note) => (
                <div
                  key={note.number}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-1 text-xs font-medium text-[#56CCF2] tabular-nums">
                    {note.number}.
                  </span>
                  <h3 className="sm:col-span-4 text-sm font-semibold text-[#F0F6FC]">
                    {note.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm text-[#8FA6BC] leading-relaxed">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F0F6FC] border-b border-[#56CCF2]/60 hover:border-[#56CCF2] hover:text-[#56CCF2] pb-0.5 transition-colors whitespace-nowrap"
              >
                <span>Contacto directo ({contactEmail})</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
