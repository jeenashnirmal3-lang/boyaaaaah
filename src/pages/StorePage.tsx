import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Search } from 'lucide-react';
import { Category, STORE_ITEMS, StoreItem } from '../data/storeData';

interface StorePageProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
  onSelectItem: (item: StoreItem) => void;
}

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'diamonds', label: 'Diamonds' },
  { id: 'evo', label: 'Evo Guns' },
  { id: 'emotes', label: 'Emotes' },
  { id: 'passes', label: 'Membership' },
];

export default function StorePage({
  activeCategory,
  onCategoryChange,
  onSelectItem,
}: StorePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Mobile: 2 per row (4 per page) | Laptop/Desktop: 3 per row (6 per page)
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const updateMatch = () => setIsDesktop(media.matches);
    updateMatch();
    media.addEventListener('change', updateMatch);
    return () => media.removeEventListener('change', updateMatch);
  }, []);

  const itemsPerPage = isDesktop ? 6 : 4;

  const filteredItems = STORE_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  // Reset to page 1 when category, search, or viewport layout changes
  useEffect(() => {
    setPage(1);
  }, [activeCategory, searchQuery, itemsPerPage]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / itemsPerPage)
  );
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const visibleItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-16">
      {/* Simple Text Intro with Low-Opacity Background */}
      <section className="relative overflow-hidden rounded-2xl border border-white/8 px-5 py-7 sm:px-8 sm:py-9">
        <img
          src="/assets/aistudio/images_199b1bc1.webp"
          alt="Free Fire Storm Arena backdrop"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/90 via-[#0B0D11]/70 to-[#0B0D11]/80 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <p className="text-xs font-medium tracking-wider text-amber-400">
            Free Fire Top-Up Store · Instant UID Delivery
          </p>
          <h1
            className="mt-2 font-bold tracking-tight text-zinc-50 leading-tight text-balance"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 4vw, 3.25rem)',
            }}
          >
            1,000 Diamonds Starting at ₹99
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
            Saste Free Fire Diamonds, Evo Guns, LOL Emote aur Memberships. Kisi
            bhi item ke price par click karein, apna UID daalein aur UPI QR se
            pay karein.
          </p>
        </div>
      </section>

      {/* Catalog Controls & Responsive Grid */}
      <section id="catalog" className="pt-6 sm:pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
          {/* Category Filter Tabs */}
          <div
            className="flex items-center gap-1 p-1 bg-[#13161D] border border-white/8 rounded-lg overflow-x-auto"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-500 text-zinc-950 font-semibold'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diamonds, LOL, AK47..."
              aria-label="Search store items"
              className="w-full sm:w-60 pl-9 pr-3 py-2 text-sm bg-[#13161D] border border-white/10 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Mobile: 2 cards per row (4 per page) | Laptop: 3 cards per row (6 per page) */}
        {visibleItems.length === 0 ? (
          <div className="py-16 text-center bg-[#13161D] border border-white/8 rounded-2xl">
            <p className="text-zinc-300 font-medium">
              No items matched "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="mt-3 px-4 py-2 text-xs font-medium bg-white/10 hover:bg-white/15 text-zinc-100 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {visibleItems.map((item) => {
              const discountPct = Math.round(
                ((item.originalPrice - item.price) / item.originalPrice) * 100
              );
              return (
                <article
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="group bg-[#13161D] border border-white/8 hover:border-amber-500/50 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  {/* 4:3 Product Image */}
                  <div className="aspect-[4/3] w-full bg-zinc-950 overflow-hidden relative">
                    {!brokenImages[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 p-4">
                        <Flame className="w-8 h-8 text-amber-400 mb-2" />
                        <span className="text-xs text-zinc-400">
                          {item.name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-400 truncate">
                        <span>{item.categoryLabel}</span>
                        {item.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-400 font-medium truncate">
                              {item.tag}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 text-sm sm:text-base font-semibold text-zinc-100 leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs text-zinc-400 line-clamp-1">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Clickable Price Button */}
                    <div className="pt-2.5 sm:pt-3 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                      <div className="flex items-baseline gap-1.5 sm:gap-2">
                        <span
                          className="text-base sm:text-lg font-semibold text-zinc-50 tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          ₹{item.price}
                        </span>
                        <span className="text-[11px] sm:text-xs text-zinc-500 line-through tabular-nums">
                          ₹{item.originalPrice}
                        </span>
                        <span className="text-[11px] sm:text-xs text-emerald-400 font-medium tabular-nums">
                          -{discountPct}%
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectItem(item);
                        }}
                        className="w-full sm:w-auto px-3 sm:px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 text-center"
                      >
                        Buy ₹{item.price}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-8 pt-6 border-t border-white/8 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-medium bg-[#13161D] border border-white/10 rounded-lg text-zinc-200 hover:border-amber-500/50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      pageNum === safePage
                        ? 'bg-amber-500 text-zinc-950'
                        : 'bg-[#13161D] text-zinc-400 hover:text-zinc-100 border border-white/10'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-medium bg-[#13161D] border border-white/10 rounded-lg text-zinc-200 hover:border-amber-500/50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
