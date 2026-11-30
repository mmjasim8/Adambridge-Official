import {BRAND_LOGOS} from '../data/companyData';
import SectionHeading from './SectionHeading';

export default function BrandsSection() {
  return (
    <section
      id="brands"
      className="py-16 lg:py-20 bg-black border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Brands" />

        {/* Single horizontal row of 4 optically aligned logos inside top and bottom lines only */}
        <div className="border-t border-b border-white/25 py-10 sm:py-12 bg-black">
          <div className="grid grid-cols-4 items-center gap-3 sm:gap-8 lg:gap-12">
            {BRAND_LOGOS.map((brand) => (
              <div
                key={brand.id}
                className="flex items-center justify-center h-8 sm:h-12 md:h-14"
              >
                <img
                  src={brand.logoSrc}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className={`h-5 sm:h-7 md:h-10 lg:h-12 w-auto max-w-full object-contain ${brand.opticalClass}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
