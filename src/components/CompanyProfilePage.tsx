import {
  ArrowLeft,
  ArrowRight,
  Building2,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_LOGOS,
  COMPANY_INFO,
  COMPANY_PROFILE_DESCRIPTION,
  REACH_STATS,
} from '../data/companyData';

interface CompanyProfilePageProps {
  onBackHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateCareer: () => void;
}

export default function CompanyProfilePage({
  onBackHome,
  onNavigateSection,
  onNavigateCareer,
}: CompanyProfilePageProps) {
  const corporateRows = [
    {
      label: 'Address',
      value: COMPANY_INFO.fullAddress,
      icon: MapPin,
      href: undefined,
      tabular: false,
    },
    {
      label: 'CIN Number',
      value: COMPANY_INFO.cin,
      icon: FileText,
      href: undefined,
      tabular: true,
    },
    {
      label: 'GST Number',
      value: COMPANY_INFO.gst,
      icon: ShieldCheck,
      href: undefined,
      tabular: true,
    },
    {
      label: 'Contact Number',
      value: COMPANY_INFO.rawPhone,
      icon: Phone,
      href: COMPANY_INFO.phoneHref,
      tabular: true,
    },
    {
      label: 'Email',
      value: COMPANY_INFO.email,
      icon: Mail,
      href: `mailto:${COMPANY_INFO.email}`,
      tabular: false,
    },
  ];

  return (
    <section className="py-14 lg:py-20 bg-black min-h-[75vh] border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/15">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('contact')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest border border-white/25 text-neutral-200 hover:bg-white hover:text-black hover:border-white transition-colors cursor-pointer"
          >
            <span>Business Inquiry</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Headline */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-normal uppercase tracking-widest text-neutral-400 mb-3">
            {COMPANY_INFO.name} · Company Profile
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold text-white tracking-tight"
            style={{textWrap: 'balance'}}
          >
            Corporate Details
          </h1>
        </div>

        {/* Main 12-Column Editorial Overview + Corporate Details Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 border-b border-white/15">
          {/* Left Column: Description & Manufacturing Visual */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-base sm:text-lg font-normal text-neutral-200 leading-relaxed">
              {COMPANY_PROFILE_DESCRIPTION}
            </p>

            <div className="border border-white/15 bg-neutral-950 overflow-hidden">
              <div className="aspect-[16/9] w-full bg-neutral-900 overflow-hidden">
                <img
                  src="/src/assets/images/hero_garments_manufacturing_1795794417030.jpg"
                  alt="Adambridge Private Limited garments manufacturing unit in Valanchery, Kerala"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/15">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-white mb-1.5">
                    Core Industry
                  </h2>
                  <p className="text-xs font-normal text-neutral-400 leading-relaxed">
                    End-to-end garments manufacturing & apparel finishing
                  </p>
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-white mb-1.5">
                    Workforce Focus
                  </h2>
                  <p className="text-xs font-normal text-neutral-400 leading-relaxed">
                    Structured career development & technical skill programs
                  </p>
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-white mb-1.5">
                    Technology Unit
                  </h2>
                  <p className="text-xs font-normal text-neutral-400 leading-relaxed">
                    Dedicated in-house application development division
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official Corporate Registration Details */}
          <aside className="lg:col-span-5 bg-neutral-950 border border-white/20 p-6 sm:p-8">
            <div className="flex items-center gap-3 pb-5 mb-2 border-b border-white/15">
              <div className="w-10 h-10 flex items-center justify-center border border-white/25 text-white shrink-0">
                <Building2 className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-normal uppercase tracking-widest text-neutral-400">
                  Registered Entity
                </p>
                <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-white">
                  {COMPANY_INFO.legalUpperName}
                </h2>
              </div>
            </div>

            <dl className="divide-y divide-white/10">
              {corporateRows.map((row) => {
                const IconComponent = row.icon;
                return (
                  <div key={row.label} className="py-4 flex items-start gap-3.5">
                    <IconComponent
                      className="w-4 h-4 text-neutral-400 shrink-0 mt-1"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0 flex-1">
                      <dt className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-sm font-normal text-white leading-relaxed break-words ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.href ? (
                          <a
                            href={row.href}
                            className="hover:underline underline-offset-4"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <div className="pt-6 mt-2 border-t border-white/15 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="flex-1 px-5 py-3 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact Office
              </button>
              <button
                type="button"
                onClick={onNavigateCareer}
                className="flex-1 px-5 py-3 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
              >
                Career Programs
              </button>
            </div>
          </aside>
        </div>

        {/* Scale & Reach Summary */}
        <div className="py-14 border-b border-white/15">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {REACH_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col items-center text-center pt-5 border-t border-white/20"
              >
                <span className="text-3xl sm:text-4xl font-bold text-white tabular-nums tracking-tight mb-2">
                  {stat.value}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Official Brands Strip */}
        <div className="pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-normal uppercase tracking-widest text-neutral-400 mb-2">
                Apparel Divisions
              </p>
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-widest text-white">
                Our Brands
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('brands')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-300 hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>View Brands Section</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-b border-white/25 py-8">
            <div className="grid grid-cols-4 items-center gap-4 sm:gap-8">
              {BRAND_LOGOS.map((brand) => (
                <div
                  key={brand.id}
                  className="flex items-center justify-center overflow-hidden py-1"
                >
                  <img
                    src={brand.logoSrc}
                    alt={`${brand.name} logo`}
                    referrerPolicy="no-referrer"
                    className={`h-5 sm:h-7 md:h-10 w-auto max-w-full object-contain ${brand.opticalClass}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
