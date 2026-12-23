import { SITE_CONFIG } from '../config/siteConfig';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative z-10 border-t border-[#d7e8dc] bg-white py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-[#0f7a3e]">Frequently asked</p>
          <h2 className="text-balance mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111b21] sm:text-3xl">
            Questions from our European & global visitors
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4a5e53] sm:text-base">
            Quick answers about joining WhatsApp chat groups safely on mobile or
            desktop and our 18+ community guidelines.
          </p>
        </div>

        <div className="divide-y divide-[#d7e8dc] border-y border-[#d7e8dc] lg:col-span-7">
          {SITE_CONFIG.faqItems.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#111b21] transition-colors hover:text-[#0f7a3e]">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl font-bold text-[#0f7a3e] transition-transform duration-150 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-[#4a5e53]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
