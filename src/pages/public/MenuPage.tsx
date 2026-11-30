import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PublicLayout } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { BUSINESS_INFO, CAFE_MENU_ITEMS } from '../../data/businessCatalog';
import { CafeMenuCategory, CafeMenuItem } from '../../types/demo';
import { formatAud } from '../../utils/policyAndFormat';

const CATEGORIES: ('All' | CafeMenuCategory)[] = [
  'All',
  'Coffee & Seasonal Drinks',
  'Seasonal Specials',
  'Weekend Brunch',
  'Light Brekkie',
  'Sandwiches & Bagels',
  'Burgers & Wraps',
  'Sides',
];

const DIETARY_FILTERS = ['Vegetarian', 'Vegan', 'GF Available', 'Gluten-Free'];

export const MenuPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CafeMenuCategory>('All');
  const [search, setSearch] = useState('');
  const [activeDietary, setActiveDietary] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<CafeMenuItem | null>(null);

  const toggleDietary = (tag: string) => {
    setActiveDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CAFE_MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
        return false;
      }
      if (activeDietary.length > 0) {
        const matchesDietary = activeDietary.every((tag) =>
          item.dietaryTags.some((dt) => dt.toLowerCase().includes(tag.toLowerCase()))
        );
        if (!matchesDietary) return false;
      }
      return true;
    });
  }, [activeDietary, search, selectedCategory]);

  const featuredPhotographed = useMemo(
    () => filteredItems.filter((item) => Boolean(item.image)),
    [filteredItems]
  );

  const groupedList = useMemo(() => {
    const map = new Map<CafeMenuCategory, CafeMenuItem[]>();
    filteredItems.forEach((item) => {
      const existing = map.get(item.category) ?? [];
      existing.push(item);
      map.set(item.category, existing);
    });
    return Array.from(map.entries());
  }, [filteredItems]);

  return (
    <PublicLayout emeraldHero>
      {/* V3 Emerald Editorial Header */}
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3.5 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Shop 7 &amp; 8, 38–46 Albany Street, St Leonards
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.03] text-balance">
              Seasonal Plates &amp; Specialty Coffee.
            </h1>
            <p className="text-sm sm:text-base text-[#FCF8F1]/85 leading-relaxed">
              Verified brunch favourites, artisan bagels, and Single Origin Roasters pours sourced
              from The Wooden Whisk’s live ordering portal. Prices shown are AUD snapshots.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.liveOrderingAndBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors shrink-0 self-start lg:self-auto"
          >
            Order Live Online
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="w-full overflow-hidden leading-none text-[#FCF8F1]" aria-hidden="true">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-6 sm:h-10 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0 24C300 54 660 0 1040 24C1240 36 1360 40 1440 22V48H0V24Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      <section className="bg-[#FCF8F1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Search, Dietary & Category Bar */}
        <div className="bg-white rounded-[28px] border border-[#E6EAE6] p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#65716C] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes, coffee, bagels..."
                aria-label="Search café menu"
                className="w-full pl-11 pr-4 py-2.5 text-sm rounded-full border border-[#E6EAE6] bg-[#FCF8F1]/60 focus:border-[#075346] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#65716C] mr-1">Dietary:</span>
              {DIETARY_FILTERS.map((tag) => {
                const active = activeDietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleDietary(tag)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-colors ${
                      active
                        ? 'bg-[#075346] text-white border-[#075346]'
                        : 'bg-[#FCF8F1] text-[#202D27] border-[#E6EAE6] hover:border-[#075346]/45'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#E6EAE6]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#075346] text-[#FCF8F1]'
                    : 'bg-[#F3EDE3] text-[#202D27]/85 hover:bg-[#EFC4A2]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-[28px] border border-[#E6EAE6] p-14 text-center space-y-3">
            <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
              No matching dishes found
            </h2>
            <p className="text-sm text-[#65716C]">
              Try clearing your search or dietary filter to view all verified menu items.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
                setActiveDietary([]);
              }}
              className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#075346] text-[#FCF8F1] text-xs font-semibold hover:bg-[#033E35]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {/* Signature Plates & Pours */}
            {featuredPhotographed.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-baseline justify-between border-b border-[#E6EAE6] pb-3">
                  <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                    Signature Plates &amp; Pours
                  </h2>
                  <span className="text-xs font-mono text-[#075346]">
                    {featuredPhotographed.length} photographed highlights
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredPhotographed.map((item) => (
                    <article
                      key={`feat-${item.id}`}
                      className="bg-white rounded-[26px] border border-[#E6EAE6] overflow-hidden flex flex-col justify-between hover:border-[#075346]/45 transition-colors group"
                    >
                      <div className="aspect-[16/10] w-full border-b border-[#E6EAE6] overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.name}
                          fallbackTitle={item.name}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="font-editorial text-2xl font-medium text-[#202D27]">
                              {item.name}
                            </h3>
                            <span className="font-mono text-sm font-semibold text-[#075346] tabular-nums shrink-0">
                              {formatAud(item.priceAud)}
                            </span>
                          </div>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#65716C] font-semibold">
                            {item.category}
                            {item.dietaryTags.length > 0
                              ? ` · ${item.dietaryTags.join(' / ')}`
                              : ''}
                          </p>
                          <p className="text-sm text-[#65716C] leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-[#E6EAE6] text-xs">
                          <button
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="font-semibold text-[#075346] hover:text-[#033E35] transition-colors"
                          >
                            Dish Details →
                          </button>
                          <a
                            href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#65716C] hover:text-[#202D27]"
                          >
                            Order Live <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Clean Typographic Menu Index Grouped by Category */}
            <div className="space-y-12">
              {groupedList.map(([categoryName, items]) => (
                <section key={categoryName} className="space-y-4">
                  <div className="flex items-baseline justify-between border-b border-[#075346]/25 pb-3">
                    <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#202D27]">
                      {categoryName}
                    </h2>
                    <span className="font-mono text-xs text-[#075346] tabular-nums">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y md:divide-y-0 border-b border-[#E6EAE6] md:border-b-0">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="py-5 border-b border-[#E6EAE6] flex flex-col justify-between gap-2"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              className="font-editorial text-2xl font-medium text-[#202D27] hover:text-[#075346] text-left transition-colors"
                            >
                              {item.name}
                            </button>
                            <span className="font-mono text-sm font-semibold text-[#075346] tabular-nums shrink-0">
                              {formatAud(item.priceAud)}
                            </span>
                          </div>
                          {item.dietaryTags.length > 0 && (
                            <p className="text-[11px] uppercase tracking-[0.14em] text-[#65716C] font-semibold">
                              {item.dietaryTags.join(' · ')}
                            </p>
                          )}
                          <p className="text-sm text-[#65716C] leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Accessible Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.name}
          className="fixed inset-0 z-50 bg-[#033E35]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-[28px] max-w-lg w-full border border-[#E6EAE6] overflow-hidden shadow-2xl">
            {selectedItem.image && (
              <div className="aspect-[16/9] w-full border-b border-[#E6EAE6]">
                <ResilientImage src={selectedItem.image} alt={selectedItem.name} />
              </div>
            )}
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#075346] font-semibold">
                    {selectedItem.category}
                  </p>
                  <h2 className="font-editorial text-3xl font-medium text-[#202D27] mt-1">
                    {selectedItem.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close dish details"
                  className="p-2 rounded-full hover:bg-[#F3EDE3] text-[#202D27]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="font-mono text-base font-semibold text-[#075346] tabular-nums">
                {formatAud(selectedItem.priceAud)}
              </p>
              <p className="text-sm text-[#65716C] leading-relaxed">{selectedItem.description}</p>
              {selectedItem.dietaryTags.length > 0 && (
                <p className="text-xs text-[#075346] font-semibold">
                  Dietary notes (source-supported): {selectedItem.dietaryTags.join(', ')}
                </p>
              )}
              <p className="text-xs text-[#65716C] border-t border-[#E6EAE6] pt-3">
                {selectedItem.priceSourceNote}. Please check the live ordering portal for daily
                availability and allergen notes.
              </p>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2.5 text-xs font-semibold rounded-full border border-[#E6EAE6] hover:bg-[#F3EDE3]"
                >
                  Close
                </button>
                <a
                  href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-full bg-[#075346] text-[#FCF8F1] hover:bg-[#033E35]"
                >
                  Order on Live Portal
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </PublicLayout>
  );
};
