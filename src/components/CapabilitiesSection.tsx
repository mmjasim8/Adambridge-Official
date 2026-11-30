import {
  Scissors,
  Layers,
  ShieldCheck,
  GraduationCap,
  Shirt,
  Code2,
  Award,
  Factory,
  Users,
} from 'lucide-react';
import {
  COMPANY_STATS,
  PRACTICE_ITEMS,
  REACH_STATS,
} from '../data/companyData';
import SectionHeading from './SectionHeading';

const PRACTICE_ICONS = [
  Scissors,
  Layers,
  ShieldCheck,
  GraduationCap,
  Shirt,
  Code2,
];

const STAT_ICONS = [Factory, ShieldCheck, Users, Award];

interface CapabilitiesSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function CapabilitiesSection({
  onNavigate,
}: CapabilitiesSectionProps) {
  return (
    <>
      {/* Our Reach and Impact Section */}
      <section className="py-20 lg:py-24 bg-black border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Reach and Impact"
            subtitle="Building scale and delivering excellence across thousands of stores and happy customers"
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {REACH_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col items-center text-center pt-6 border-t border-white/20"
              >
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tabular-nums tracking-tight mb-3">
                  {stat.value}
                </span>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-300">
                  {stat.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Factory Inspection Image + "How We Operate" Grid */}
      <section className="bg-neutral-950 border-b border-white/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Grayscale Garment Quality Photo with Overlay Box */}
          <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[440px] bg-black overflow-hidden border-b lg:border-b-0 lg:border-r border-white/15">
            <img
              src="/src/assets/images/garment_quality_inspection_1795794418001.jpg"
              alt="Adambridge garment quality inspection specialists examining tailored apparel"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/55"
            />
            <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
              <div className="w-full max-w-sm bg-black/80 border border-white/30 p-7 text-center">
                <h3 className="text-base font-bold uppercase tracking-widest text-white mb-3">
                  Garments & Growth
                </h3>
                <p className="text-sm font-normal text-neutral-200 leading-relaxed mb-6">
                  Registered under Indian Corporate Law (CIN:
                  U17299KL2021PTC067793), operating garments manufacturing and
                  career development programs from Valanchery, Kerala.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest border border-white text-white hover:bg-white hover:text-black transition-colors duration-150 cursor-pointer"
                >
                  Connect With Us
                </button>
              </div>
            </div>
          </div>

          {/* Right "How We Operate" 6-Item Grid */}
          <div className="lg:col-span-7 px-6 sm:px-10 lg:px-14 py-14 lg:py-16 flex flex-col justify-center">
            <div className="mb-10">
              <h2 className="text-2xl font-bold uppercase tracking-widest text-white">
                How We Operate
              </h2>
              <div
                aria-hidden="true"
                className="mt-3 flex flex-col gap-1"
              >
                <span className="block w-12 h-px bg-white/70" />
                <span className="block w-7 h-px bg-white/40" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRACTICE_ITEMS.map((item, idx) => {
                const IconComponent = PRACTICE_ICONS[idx % PRACTICE_ICONS.length];
                return (
                  <div key={item.id} className="flex flex-col items-start">
                    <div className="w-10 h-10 flex items-center justify-center border border-white/25 text-white mb-3">
                      <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-normal text-neutral-400">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Monochrome Stats Strip */}
      <section className="py-16 bg-black border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {COMPANY_STATS.map((stat, idx) => {
              const IconComponent = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-center py-4 border border-white/10 bg-neutral-950"
                >
                  <IconComponent
                    className="w-6 h-6 text-white mb-3"
                    strokeWidth={1.75}
                  />
                  <div className="text-3xl font-bold text-white tabular-nums mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-normal uppercase tracking-widest text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
