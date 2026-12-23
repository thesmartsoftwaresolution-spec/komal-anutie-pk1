import { SITE_CONFIG } from '../config/siteConfig';

export function HobbiesSection() {
  return (
    <section
      id="hobbies"
      className="relative z-10 border-t border-[#d7e8dc] bg-[#f4faf6] py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0f7a3e]">Favourite hobbies</p>
          <h2 className="text-balance mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111b21] sm:text-3xl">
            {SITE_CONFIG.hobbiesHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4a5e53] sm:text-base">
            {SITE_CONFIG.hobbiesLead}
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.hobbies.map((hobby, index) => {
            const isFeatured = index === 0 || index === 4;
            return (
              <article
                key={hobby.number}
                className={`group flex flex-col justify-between rounded-2xl border border-[#d7e8dc] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#0f7a3e]/50 hover:shadow-[0_12px_26px_-18px_rgba(15,122,62,0.3)] ${
                  isFeatured ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#4a5e53]">
                    <span className="tabular-nums font-bold text-[#0f7a3e]">
                      {hobby.number}
                    </span>
                    <span className="font-medium">{hobby.subtitle}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#111b21] transition-colors duration-150 group-hover:text-[#0f7a3e]">
                    {hobby.title}
                  </h3>

                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#4a5e53]">
                    {hobby.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-[#eaf6ee] pt-3 text-xs font-medium text-[#4a5e53]">
                  {hobby.moodNote}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
