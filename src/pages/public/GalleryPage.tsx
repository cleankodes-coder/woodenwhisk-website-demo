import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PublicLayout } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../../data/businessCatalog';

const GALLERY_ITEMS = [
  {
    src: GENERATED_IMAGES.v3HeroTable,
    title: 'Long-Table Catering Hospitality',
    caption: 'Styled catering tables, seasonal platters, and sunlit hospitality settings.',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    src: GENERATED_IMAGES.cafeInteriorPortrait,
    title: 'Timber & Linen Warmth',
    caption: 'Architectural oak shelving, warm stoneware, and natural light across the dining room.',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3] lg:aspect-[4/5]',
  },
  {
    src: GENERATED_IMAGES.v3SignaturePlatter,
    title: 'Signature Savoury Feast',
    caption: 'Warm artisan sliders, roasted golden bites, and herb-garnished platters.',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    src: GENERATED_IMAGES.v3PeachBrunch,
    title: 'Morning Brunch Table',
    caption: 'Toasted sourdough, seasonal greens, fruit bowls, and flat white service.',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    src: GENERATED_IMAGES.heroCafe,
    title: 'Morning Light on Albany Street',
    caption: 'Warm oak tables, espresso bar service, and sunlit café seating.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: GENERATED_IMAGES.brunchSpread,
    title: 'Seasonal Brunch & Matcha Clouds',
    caption:
      'Brisket Benedict, Smoked Salmon Delight, Tropical Acai Bowl, and Iced Mango Matcha Cloud.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: GENERATED_IMAGES.coffeePour,
    title: 'Single Origin Roasters Espresso',
    caption: 'Silky milk pours alongside our Tiramisu Affogato.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: GENERATED_IMAGES.sourdoughBrunch,
    title: 'Sourdough & Poached Eggs',
    caption: 'Classic Smash Avo with whipped feta, cherry tomatoes, dukkah and lemon.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: GENERATED_IMAGES.briocheSweet,
    title: 'Brioche & Bakery Pastries',
    caption: 'Golden thick-cut brioche French toast, seasonal berries and flaky croissants.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: GENERATED_IMAGES.grazingPlatter,
    title: 'Medium Grazing Platters',
    caption: 'Curated cheeses, seasonal fruits, sourdough, and vegetarian arancini.',
    span: 'lg:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    src: GENERATED_IMAGES.wrapsPlatters,
    title: 'Executive Wraps & Sandwiches',
    caption: 'Halved gourmet wraps and point sandwiches arranged for St Leonards offices.',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    src: GENERATED_IMAGES.morningTea,
    title: 'Corporate Morning Tea Catering',
    caption: 'Mini croissants, savoury mini quiches, and mini yoghurt & granola cups.',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    src: GENERATED_IMAGES.v3CanapesBeverages,
    title: 'Coffee Dispensers & Refreshments',
    caption: 'Single Origin batch-brewed coffee service and chilled pressed juices for events.',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
  {
    src: GENERATED_IMAGES.functionsCanapes,
    title: 'Evening Functions & Sliders',
    caption: 'Intimate gatherings served with grilled chicken sliders and savoury canapés.',
    span: 'lg:col-span-6',
    aspect: 'aspect-[16/10]',
  },
];

export const GalleryPage: React.FC = () => {
  return (
    <PublicLayout emeraldHero>
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Editorial Visual Showcase
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.03]">
              Gallery
            </h1>
            <p className="text-sm sm:text-base text-[#FCF8F1]/85 leading-relaxed">
              Illustrative editorial imagery created for this website redesign preview. Follow{' '}
              {BUSINESS_INFO.instagramHandle} on Instagram for real daily café photography.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#EFC4A2] text-[#033E35] text-xs font-semibold shrink-0 hover:bg-[#f4d2b7] transition-colors"
          >
            Instagram {BUSINESS_INFO.instagramHandle}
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

      <section className="bg-[#FCF8F1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.title}
              className={`${item.span} bg-white rounded-[28px] border border-[#E6EAE6] overflow-hidden flex flex-col group`}
            >
              <div className={`${item.aspect} w-full border-b border-[#E6EAE6] overflow-hidden`}>
                <ResilientImage
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <figcaption className="p-6 space-y-1">
                <h2 className="font-editorial text-2xl font-medium text-[#202D27]">{item.title}</h2>
                <p className="text-sm text-[#65716C]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
};
