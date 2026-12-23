import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { SITE_CONFIG, type WhatsAppGroup } from '../config/siteConfig';
import {
  GROUP_FILTER_OPTIONS,
  filterGroups,
  type GroupFilterOption,
} from '../utils/galleryLogic';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppGroupsSectionProps {
  groups: WhatsAppGroup[];
  activeCategory: GroupFilterOption;
  onCategoryChange: (category: GroupFilterOption) => void;
}

export function WhatsAppGroupsSection({
  groups,
  activeCategory,
  onCategoryChange,
}: WhatsAppGroupsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = useMemo(
    () => filterGroups(groups, activeCategory, searchQuery),
    [groups, activeCategory, searchQuery],
  );

  return (
    <section
      id="groups"
      className="relative z-10 border-y border-[#d7e8dc] bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f7a3e]">
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp directory · 18+</span>
            </p>
            <h2 className="text-balance mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111b21] sm:text-3xl">
              {SITE_CONFIG.groupsHeading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4a5e53] sm:text-base">
              {SITE_CONFIG.groupsLead}
            </p>
          </div>

          <div className="w-full md:w-72 shrink-0">
            <label htmlFor="group-search-input" className="sr-only">
              Search WhatsApp groups
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4a5e53]"
                aria-hidden="true"
              />
              <input
                id="group-search-input"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search WhatsApp groups..."
                className="min-h-[44px] w-full rounded-full border border-[#b8d8c2] bg-[#f4faf6] pl-10 pr-4 text-sm text-[#111b21] placeholder:text-[#4a5e53]/75 focus:border-[#0f7a3e] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter WhatsApp groups by category"
          className="mt-7 flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-xl border border-[#d7e8dc] bg-[#f4faf6] p-1.5"
        >
          {GROUP_FILTER_OPTIONS.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`whitespace-nowrap shrink-0 min-h-[38px] rounded-lg px-3.5 text-sm font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-[#0f7a3e] text-white shadow-xs'
                    : 'text-[#4a5e53] hover:bg-white hover:text-[#0f7a3e]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredGroups.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#b8d8c2] bg-[#f4faf6] px-6 py-12 text-center">
            <WhatsAppIcon className="mx-auto h-8 w-8 text-[#0f7a3e]/80" />
            <h3 className="mt-3 text-lg font-bold text-[#111b21]">
              No active links in “{activeCategory}” right now
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4a5e53]">
              New {activeCategory} invite links are being verified for our
              European community. Browse all active groups or request a topic in
              the guestbook below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('All');
                  setSearchQuery('');
                }}
                className="min-h-[42px] rounded-full bg-[#0f7a3e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0b6131]"
              >
                Show All Groups
              </button>
              <a
                href="#notes"
                className="inline-flex min-h-[42px] items-center rounded-full border border-[#b8d8c2] bg-white px-5 text-sm font-semibold text-[#111b21] transition-colors hover:border-[#0f7a3e] hover:text-[#0f7a3e]"
              >
                Request a Group
              </a>
            </div>
          </div>
        ) : (
          <div
            data-testid="groups-grid"
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredGroups.map((group) => (
              <article
                key={group.id}
                data-testid="group-card"
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#d7e8dc] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#0f7a3e]/50 hover:shadow-[0_14px_30px_-20px_rgba(15,122,62,0.35)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#eaf6ee]">
                  <SafeImage
                    src={group.imageUrl}
                    alt={`${group.name} cover image`}
                    fallbackTitle={group.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#4a5e53]">
                      {group.category} · {group.regionLabel}
                    </p>
                    <h3 className="mt-2 flex items-center gap-2 text-lg font-bold text-[#111b21]">
                      <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#0f7a3e]" />
                      <span>{group.name}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a5e53]">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#eaf6ee] pt-4">
                    <span className="text-xs font-semibold text-[#0f7a3e]">
                      {group.membersLabel}
                    </span>
                    <a
                      href={group.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap shrink-0 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0f7a3e] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0b6131]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Join Group
                    </a>
                  </div>
                </div>
              </article>
            ))}

            {/* Smartlink partner card balancing the 6th desktop grid slot */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#b8d8c2] bg-gradient-to-br from-[#ffffff] to-[#eaf6ee] p-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f7a3e]">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>More communities · 18+</span>
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#111b21]">
                  Discover more recommended adult communities
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4a5e53]">
                  Explore additional featured community rooms and offers curated
                  for European and international adult visitors.
                </p>
              </div>

              <div className="mt-6 border-t border-[#d7e8dc] pt-4">
                <a
                  href={SITE_CONFIG.smartlinkUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0f7a3e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0b6131]"
                >
                  Open More Groups
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
