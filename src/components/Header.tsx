import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#groups', label: 'Groups' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#d7e8dc] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-w-0 shrink items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight text-[#111b21] transition-colors hover:text-[#0f7a3e] sm:text-lg"
        >
          <WhatsAppIcon className="h-6 w-6 shrink-0 text-[#0f7a3e]" />
          <span className="truncate">{SITE_CONFIG.brandName}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-[#4a5e53] underline-offset-4 transition-colors duration-150 hover:text-[#0f7a3e] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#groups"
            className="whitespace-nowrap shrink-0 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#0f7a3e] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0b6131] active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Join Groups</span>
            <span className="sm:hidden">Groups</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111b21] transition-colors hover:bg-[#eaf6ee] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#d7e8dc] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[#111b21] transition-colors hover:bg-[#eaf6ee] hover:text-[#0f7a3e]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
