import { SITE_CONFIG } from '../config/siteConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 border-t border-[#d7e8dc] bg-white py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-[#0f7a3e]">About me</p>
          <h2 className="text-balance mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111b21] sm:text-3xl">
            {SITE_CONFIG.aboutHeading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4a5e53] sm:text-base">
            {SITE_CONFIG.aboutIntro}
          </p>

          <figure className="mt-6 rounded-2xl border border-[#d7e8dc] bg-[#f4faf6] p-5">
            <blockquote className="text-base italic leading-relaxed text-[#111b21]">
              “{SITE_CONFIG.aboutQuote}”
            </blockquote>
            <figcaption className="mt-2.5 text-xs font-semibold text-[#0f7a3e]">
              — Komal Auntie
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col justify-center divide-y divide-[#d7e8dc] border-y border-[#d7e8dc] lg:col-span-7">
          {SITE_CONFIG.romanticTraits.map((trait) => (
            <article key={trait.number} className="py-6">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-5">
                <span className="tabular-nums text-sm font-bold text-[#0f7a3e] shrink-0">
                  {trait.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[#111b21]">
                    {trait.title}
                  </h3>
                  <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-[#4a5e53]">
                    {trait.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
