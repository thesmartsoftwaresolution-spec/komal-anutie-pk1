import { SITE_CONFIG } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#d7e8dc] bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-base font-bold text-[#111b21] hover:text-[#0f7a3e]"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#0f7a3e]" />
            <span>{SITE_CONFIG.brandName}</span>
          </a>
          <p className="mt-1 text-sm text-[#4a5e53]">
            18+ active WhatsApp group directory · Europe & global.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-6 text-sm font-semibold text-[#4a5e53]"
        >
          <a href="#groups" className="transition-colors hover:text-[#0f7a3e]">
            Groups
          </a>
          <a href="#gallery" className="transition-colors hover:text-[#0f7a3e]">
            Gallery
          </a>
          <a href="#about" className="transition-colors hover:text-[#0f7a3e]">
            About
          </a>
          <a href="#faq" className="transition-colors hover:text-[#0f7a3e]">
            FAQ
          </a>
          <a
            href={SITE_CONFIG.smartlinkUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="transition-colors hover:text-[#0f7a3e]"
          >
            More Groups
          </a>
        </nav>

        <p className="text-xs text-[#4a5e53]">
          © {year} {SITE_CONFIG.brandName} · Adults 18+ only
        </p>
      </div>
    </footer>
  );
}
