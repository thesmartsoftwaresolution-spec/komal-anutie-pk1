import { SITE_CONFIG } from '../config/siteConfig';

export function RomanticRibbon() {
  const repeated = [...SITE_CONFIG.ribbonPhrases, ...SITE_CONFIG.ribbonPhrases];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 overflow-hidden border-y border-[#d7e8dc] bg-[#eaf6ee] py-3"
    >
      <div className="animate-ribbon-scroll flex items-center gap-10 whitespace-nowrap">
        {repeated.map((phrase, idx) => (
          <span
            key={`${phrase}-${idx}`}
            className="inline-flex items-center gap-10 text-sm font-semibold text-[#111b21]/80"
          >
            <span>{phrase}</span>
            <span className="text-[#0f7a3e]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
