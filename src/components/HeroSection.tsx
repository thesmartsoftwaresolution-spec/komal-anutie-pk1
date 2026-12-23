import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pb-12"
    >
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="animate-fade-up flex flex-col justify-center lg:col-span-7">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0f7a3e]">
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{SITE_CONFIG.heroEyebrow}</span>
          </p>

          <h1 className="text-balance text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#111b21]">
            {SITE_CONFIG.heroTitle}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4a5e53]">
            {SITE_CONFIG.heroLead}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#groups"
              className="whitespace-nowrap shrink-0 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0f7a3e] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0b6131]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Browse WhatsApp Groups
            </a>
            <a
              href="#gallery"
              className="whitespace-nowrap shrink-0 inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#b8d8c2] bg-white px-5 text-sm font-semibold text-[#111b21] transition-colors duration-150 hover:border-[#0f7a3e] hover:text-[#0f7a3e]"
            >
              View Gallery
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: '80ms' }}>
          <div className="relative aspect-[4/3] max-h-[380px] w-full overflow-hidden rounded-2xl border border-[#d7e8dc] bg-[#eaf6ee] shadow-[0_14px_34px_-22px_rgba(15,122,62,0.3)] lg:aspect-auto lg:h-full lg:max-h-[420px]">
            <SafeImage
              src={SITE_CONFIG.heroPhotoUrl}
              alt={SITE_CONFIG.heroPhotoAlt}
              fallbackTitle="Komal Auntie"
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111b21]/82 via-[#111b21]/30 to-transparent px-5 pb-4 pt-10">
              <p className="text-base font-bold text-white">Komal Auntie</p>
              <p className="text-xs text-white/90">{SITE_CONFIG.audienceNotice}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 border-y border-[#d7e8dc] py-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {SITE_CONFIG.signatureHighlights.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold text-[#4a5e53]">{item.label}</span>
            <span className="text-sm font-bold text-[#111b21]">{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
