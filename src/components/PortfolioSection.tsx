import {useState} from 'react';
import {ArrowRight, X, Check} from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/companyData';
import SectionHeading from './SectionHeading';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Apparel',
  'Manufacturing',
  'Programs',
];

interface PortfolioSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function PortfolioSection({onNavigate}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    null,
  );

  const visibleItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="py-20 lg:py-24 bg-neutral-950 border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Garments & Operations Showcase"
          subtitle="Inside Adambridge Private Limited’s Valanchery garment production lines, apparel brand divisions, and career development initiatives."
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter showcase by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-widest border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-neutral-300 border-white/25 hover:border-white hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Checkerboard 2-Column Alternating Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/15">
          {visibleItems.map((item, idx) => {
            const isSecondRowDesktop = idx >= 2;

            return (
              <article
                key={item.id}
                className={`grid grid-cols-1 sm:grid-cols-2 border-b border-white/15 ${
                  idx % 2 === 0 ? 'lg:border-r lg:border-white/15' : ''
                } last:border-b-0`}
              >
                {/* Image Cell */}
                <div
                  className={`relative min-h-[240px] bg-black overflow-hidden ${
                    isSecondRowDesktop ? 'sm:order-2' : 'sm:order-1'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Details Cell */}
                <div
                  className={`p-7 bg-black flex flex-col justify-between ${
                    isSecondRowDesktop ? 'sm:order-1' : 'sm:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-normal text-neutral-400 mb-2">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.year}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm font-normal text-neutral-300 leading-relaxed mb-6">
                      {item.summary}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveProject(item)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-neutral-300 transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Showcase Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-neutral-950 border border-white/25 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 bg-black border-b border-white/15">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close showcase preview"
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-black/80 border border-white/40 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-normal text-neutral-400 mb-2">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.client}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="text-2xl font-bold text-white mb-4"
              >
                {activeProject.title}
              </h3>

              <p className="text-sm font-normal text-neutral-300 leading-relaxed mb-6">
                {activeProject.details}
              </p>

              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProject.deliverables.map((deliv) => (
                    <li
                      key={deliv}
                      className="flex items-center gap-2.5 text-sm font-normal text-white"
                    >
                      <Check className="w-4 h-4 text-white shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:border-white transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveProject(null);
                    onNavigate('contact');
                  }}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
