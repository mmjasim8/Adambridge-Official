import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Check,
  Layers,
  Minus,
  MonitorSmartphone,
  PackageCheck,
  Plus,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Store,
  Users,
  X,
} from 'lucide-react';
import {
  APP_STORE_PRODUCTS,
  COMPANY_INFO,
  type AppStoreProduct,
} from '../data/companyData';
import type {AppEntry} from '../types/news';

interface AppStorePageProps {
  onBackHome: () => void;
  onContactTeam: () => void;
  onOpenAppDetail: (appId: string) => void;
}

const HERO_LEFT_FEATURES = [
  {
    title: 'Live Floor Tracking',
    description:
      'Cut-and-sew production batches and garment quality audits synced in real time.',
    icon: Smartphone,
  },
  {
    title: 'Full Responsive',
    description:
      'Built for smooth operation across factory tablets, mobile phones, and desktops.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Store Order Sync',
    description:
      'Direct B2B wholesale ordering connected across 10,000+ retail outlets.',
    icon: Store,
  },
];

const HERO_RIGHT_FEATURES = [
  {
    title: 'Brand Catalogs',
    description:
      'Unified digital assortments for Babylu, John Pilot, Zaiyara, and ADB lines.',
    icon: Layers,
  },
  {
    title: 'Workforce Growth',
    description:
      'Structured career development modules and supervisor training tracking.',
    icon: Send,
  },
  {
    title: 'Dedicated Support',
    description:
      'Maintained by Adambridge’s Valanchery in-house Application Development Team.',
    icon: ShieldCheck,
  },
];

const WHY_CHOOSE_ACCORDION = [
  {
    id: 'inhouse',
    title: 'Built by our in-house engineering team',
    body: 'Alongside our core garments manufacturing in Valanchery, Adambridge maintains a dedicated Application Development Team building custom mobile and web tools tailored precisely to textile operations, wholesale trade, and career programs.',
    ctaLabel: 'Get App',
  },
  {
    id: 'floor-qa',
    title: 'Real-time garments floor & quality sync',
    body: 'Track pattern cutting, stitching lines, GSM fabric logs, and final quality assurance checks before every batch leaves our Valanchery production facility.',
  },
  {
    id: 'retail-reach',
    title: 'Direct wholesale access for 10,000+ stores',
    body: 'Retail partners and regional distributors can browse seasonal apparel assortments across Babylu, John Pilot, and Zaiyara with transparent GST invoicing and dispatch updates.',
  },
  {
    id: 'career-hub',
    title: 'Integrated workforce & career development',
    body: 'Apprentices, tailors, and line supervisors can access skill progression milestones, technical assessments, and internal placement tracks in one place.',
  },
];

export default function AppStorePage({
  onContactTeam,
  onOpenAppDetail,
}: AppStorePageProps) {
  const [openAccordionId, setOpenAccordionId] = useState<string>('inhouse');
  const [activeHeroTab, setActiveHeroTab] = useState<
    'Catalog' | 'Orders' | 'Floor'
  >('Catalog');
  const [uploadedApps, setUploadedApps] = useState<AppEntry[]>([]);
  const [appsLoading, setAppsLoading] = useState(true);
  const [modalApp, setModalApp] = useState<{
    product: AppStoreProduct;
    platformLabel: string;
  } | null>(null);
  const [requestConfirmed, setRequestConfirmed] = useState(false);

  useEffect(() => {
    let active = true;
    const loadApps = async () => {
      try {
        const res = await fetch('/api/apps');
        if (res.ok) {
          const data = (await res.json()) as {apps?: AppEntry[]};
          if (active) {
            setUploadedApps(Array.isArray(data.apps) ? data.apps : []);
          }
        }
      } catch {
        // Keep clean empty state if server unreachable
      } finally {
        if (active) setAppsLoading(false);
      }
    };
    void loadApps();
    return () => {
      active = false;
    };
  }, []);

  const openPlatformModal = (
    product: AppStoreProduct,
    platformLabel: string,
  ) => {
    setRequestConfirmed(false);
    setModalApp({product, platformLabel});
  };

  const featuredTradeApp =
    APP_STORE_PRODUCTS.find((p) => p.id === 'adb-retail-connect') ??
    APP_STORE_PRODUCTS[0];
  const floorTrackApp =
    APP_STORE_PRODUCTS.find((p) => p.id === 'adb-production-suite') ??
    APP_STORE_PRODUCTS[0];
  const careerHubApp =
    APP_STORE_PRODUCTS.find((p) => p.id === 'adb-career-portal') ??
    APP_STORE_PRODUCTS[0];

  return (
    <div className="bg-white text-black">
      {/* SECTION 1: Atmospheric Twilight Hero with Central Phone & Flanking Features */}
      <section className="relative overflow-hidden bg-[#2b2633] text-white py-16 lg:py-24">
        <img
          src="/src/assets/images/appstore_twilight_ridge_1795940522579.jpg"
          alt="Atmospheric mountain horizon backdrop for Adambridge mobile applications"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2b2434]/70 via-[#3b3040]/55 to-[#1c1822]/85"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Headline & Platform CTAs */}
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <h1
              className="text-3xl sm:text-5xl font-bold uppercase tracking-wider text-white"
              style={{textWrap: 'balance'}}
            >
              App Store
            </h1>
            <div
              aria-hidden="true"
              className="w-10 h-0.5 bg-white/80 mx-auto my-4"
            />
            <p className="text-xs sm:text-sm font-normal text-neutral-200 leading-relaxed mb-7">
              Dedicated enterprise, wholesale trade, and garments manufacturing
              applications built by {COMPANY_INFO.name}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openPlatformModal(featuredTradeApp, 'App Store')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-bold uppercase tracking-widest border border-white text-white bg-transparent hover:bg-white hover:text-black transition-colors whitespace-nowrap cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                <span>App Store</span>
              </button>
              <button
                type="button"
                onClick={() => openPlatformModal(featuredTradeApp, 'Google Play')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-bold uppercase tracking-widest bg-[#D92B52] text-white border border-[#D92B52] hover:bg-[#be2144] transition-colors whitespace-nowrap cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Google Play</span>
              </button>
            </div>
          </div>

          {/* 3-Column Feature Ring + Central Phone Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
            {/* Left 3 Features (Right-Aligned on Desktop) */}
            <div className="lg:col-span-4 space-y-8">
              {HERO_LEFT_FEATURES.map((feat) => {
                const IconComponent = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="flex items-start lg:flex-row-reverse gap-4 lg:text-right"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-white/80 flex items-center justify-center shrink-0 text-white bg-black/20">
                      <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white mb-1.5">
                        {feat.title}
                      </h2>
                      <p className="text-xs font-normal text-neutral-200 leading-relaxed max-w-xs lg:ml-auto">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center Uploaded Mobile Phone Frame */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-[300px] sm:w-[355px] aspect-[621/949] select-none lg:translate-x-[8%]">
                <img
                  src="/assets/aistudio/mob_15175739.png"
                  alt="Adambridge mobile application preview device"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain drop-shadow-2xl pointer-events-none"
                />

                {/* Interactive ADB Connect Screen Inside Uploaded Phone Bezel */}
                <div className="absolute z-10 top-[7.5%] bottom-[2.4%] left-[3.8%] right-[31.2%] bg-white text-black rounded-b-[18px] overflow-hidden flex flex-col">
                  {/* App Top Bar */}
                  <div className="px-2.5 sm:px-3 py-2 sm:py-2.5 border-b border-black/10 flex items-center justify-between gap-1 bg-neutral-50 shrink-0">
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-black truncate">
                      ADB Connect
                    </span>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {(['Catalog', 'Orders', 'Floor'] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setActiveHeroTab(tab)}
                          className={`px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            activeHeroTab === tab
                              ? 'bg-[#D92B52] text-white'
                              : 'text-neutral-600 hover:text-black'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Screen Preview Content */}
                  <div className="p-2.5 sm:p-3 space-y-2 flex-1 relative bg-neutral-50/70 overflow-hidden">
                    <div className="p-2 sm:p-2.5 bg-white border border-black/10">
                      <div className="text-[9px] font-bold uppercase tracking-widest text-[#D92B52] mb-0.5">
                        {activeHeroTab === 'Catalog'
                          ? 'Active Apparel Lines'
                          : activeHeroTab === 'Orders'
                            ? 'Retail Partner Network'
                            : 'Valanchery Unit Status'}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-black tabular-nums">
                        {activeHeroTab === 'Catalog'
                          ? '100+ Garment SKUs'
                          : activeHeroTab === 'Orders'
                            ? '10,000+ Stores'
                            : '100% QA Inspected'}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      {(activeHeroTab === 'Catalog'
                        ? [
                            {name: 'Babylu Infant Wear', sub: 'Cotton Essentials · Ready'},
                            {name: 'John Pilot Apparel', sub: 'Formal & Casual Shirts'},
                            {name: 'Zaiyara Collection', sub: 'Seasonal Apparel Line'},
                            {name: 'ADB Private Label', sub: 'Bulk Cut & Sew Orders'},
                          ]
                        : activeHeroTab === 'Orders'
                          ? [
                              {name: 'Malabar Retail Hub', sub: 'Order #ADB-4092 · Dispatched'},
                              {name: 'Kochi Apparel Mart', sub: 'Order #ADB-4098 · Packed'},
                              {name: 'Calicut Style Store', sub: 'Order #ADB-4104 · Verified'},
                              {name: 'Thrissur Traders', sub: 'Order #ADB-4110 · In Queue'},
                            ]
                          : [
                              {name: 'Pattern & Cutting', sub: 'Line A & B Active'},
                              {name: 'Industrial Stitching', sub: 'Daily Batch Output'},
                              {name: 'GSM & Seam QA', sub: 'Inspection Desk Passed'},
                              {name: 'Career Trainees', sub: 'Batch 2026 Active'},
                            ]
                      ).map((row) => (
                        <div
                          key={row.name}
                          className="p-2 bg-white border border-black/10 flex items-center justify-between gap-1.5"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-black truncate">
                              {row.name}
                            </div>
                            <div className="text-[9px] font-normal text-neutral-500 truncate">
                              {row.sub}
                            </div>
                          </div>
                          <ArrowRight className="w-3 h-3 text-[#D92B52] shrink-0" />
                        </div>
                      ))}
                    </div>

                    {/* Floating Crimson Action Button */}
                    <button
                      type="button"
                      onClick={() =>
                        openPlatformModal(featuredTradeApp, 'Mobile App Access')
                      }
                      aria-label="Open Adambridge app access"
                      className="absolute bottom-3 right-3 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#D92B52] text-white flex items-center justify-center shadow-lg hover:bg-[#be2144] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 3 Features (Left-Aligned on Desktop) */}
            <div className="lg:col-span-4 space-y-8">
              {HERO_RIGHT_FEATURES.map((feat) => {
                const IconComponent = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="flex items-start gap-4 text-left"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-white/80 flex items-center justify-center shrink-0 text-white bg-black/20">
                      <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white mb-1.5">
                        {feat.title}
                      </h2>
                      <p className="text-xs font-normal text-neutral-200 leading-relaxed max-w-xs">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Uploaded Apps Strip (Icon & Name Only) */}
      <section className="bg-[#F4F4F4] text-black py-14 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {appsLoading ? (
            <p className="text-center text-xs font-normal uppercase tracking-widest text-neutral-500">
              Loading applications...
            </p>
          ) : uploadedApps.length === 0 ? (
            <p className="text-center text-xs font-normal uppercase tracking-widest text-neutral-500">
              No APK applications published yet.
            </p>
          ) : (
            <div className="flex flex-wrap items-start justify-center gap-10 sm:gap-16">
              {uploadedApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => onOpenAppDetail(app.id)}
                  className="group flex flex-col items-center w-40 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92B52]"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex items-center justify-center overflow-hidden mb-3.5 transition-transform duration-150 group-hover:scale-105">
                    {app.iconUrl ? (
                      <img
                        src={app.iconUrl}
                        alt={app.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="w-full h-full bg-white border border-black/10 rounded-2xl flex items-center justify-center">
                        <Smartphone
                          className="w-10 h-10 text-black"
                          strokeWidth={1.75}
                        />
                      </div>
                    )}
                  </div>
                  <h2 className="text-sm font-bold tracking-wide text-black group-hover:text-[#D92B52] transition-colors">
                    {app.name}
                  </h2>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: White Split Showcase ("Adambridge Trade Connect" + Stacked Screens) */}
      <section className="bg-white text-black py-20 lg:py-24 border-b border-black/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Copy & Buttons */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl font-bold uppercase tracking-wider text-black leading-tight"
              style={{textWrap: 'balance'}}
            >
              {featuredTradeApp.name}
            </h2>
            <div
              aria-hidden="true"
              className="w-10 h-0.5 bg-[#D92B52] mx-auto lg:mx-0 my-5"
            />
            <p className="text-sm font-normal text-neutral-600 leading-relaxed mb-8">
              {featuredTradeApp.details}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => openPlatformModal(featuredTradeApp, 'App Store')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest border border-black/25 text-black bg-white hover:bg-black hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                <span>App Store</span>
              </button>
              <button
                type="button"
                onClick={() => openPlatformModal(featuredTradeApp, 'Google Play')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest bg-[#D92B52] text-white border border-[#D92B52] hover:bg-[#be2144] transition-colors whitespace-nowrap cursor-pointer"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Google Play</span>
              </button>
            </div>
          </div>

          {/* Right Layered Isometric Stacked Screens */}
          <div className="lg:col-span-7 flex items-center justify-center py-8">
            <div className="relative w-full max-w-md h-[320px] sm:h-[360px]">
              {/* Layer 1 (Bottom Dark Plate) */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-20 h-52 bg-neutral-900 shadow-xl border border-black/20"
                style={{
                  transform:
                    'perspective(900px) rotateX(48deg) rotateZ(-26deg)',
                }}
              />
              {/* Layer 2 (Middle Crimson Plate) */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-10 h-52 bg-[#D92B52] shadow-xl"
                style={{
                  transform:
                    'perspective(900px) rotateX(48deg) rotateZ(-26deg)',
                }}
              />
              {/* Layer 3 (Top White Interactive UI Layer) */}
              <div
                className="absolute inset-x-10 top-0 h-56 bg-white border border-black/15 shadow-2xl p-5 flex flex-col justify-between"
                style={{
                  transform:
                    'perspective(900px) rotateX(48deg) rotateZ(-26deg)',
                }}
              >
                <div className="flex items-center justify-between border-b border-black/10 pb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-black">
                    Trade Connect
                  </span>
                  <span className="text-[11px] font-bold text-[#D92B52] tabular-nums">
                    10,000+ Stores
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 my-2">
                  <div className="p-2.5 bg-neutral-100 border border-black/10">
                    <div className="text-[10px] font-bold uppercase text-neutral-500">
                      Babylu
                    </div>
                    <div className="text-xs font-bold text-black">
                      Infant Series
                    </div>
                  </div>
                  <div className="p-2.5 bg-neutral-100 border border-black/10">
                    <div className="text-[10px] font-bold uppercase text-neutral-500">
                      John Pilot
                    </div>
                    <div className="text-xs font-bold text-black">
                      Apparel Sets
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-black/10">
                  <span className="text-[11px] font-normal text-neutral-600">
                    Valanchery Wholesale Hub
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#D92B52] text-white flex items-center justify-center">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Light Gray "WHY CHOOSE US" Dual Phone Mockups + Accordion */}
      <section className="bg-[#F4F4F4] text-black py-20 lg:py-24 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Overlapping Dual Smartphone Mockups */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-[300px] sm:w-[340px] h-[440px]">
              {/* Back Phone */}
              <div className="absolute left-0 top-0 w-[210px] h-[390px] rounded-[30px] bg-neutral-900 p-2.5 shadow-xl border border-black/20">
                <div className="w-full h-full rounded-[22px] bg-white overflow-hidden flex flex-col">
                  <div className="p-4 bg-neutral-950 text-white">
                    <div className="text-[10px] uppercase tracking-widest text-neutral-400">
                      Production Output
                    </div>
                    <div className="text-xl font-bold tabular-nums mt-1">
                      100+ Products
                    </div>
                  </div>
                  <div className="p-4 space-y-3 text-xs text-neutral-700">
                    <div className="pb-2 border-b border-black/10">
                      Cut & Sew Line A
                    </div>
                    <div className="pb-2 border-b border-black/10">
                      Fabric GSM Audit
                    </div>
                    <div className="pb-2 border-b border-black/10">
                      Final Stitch QA
                    </div>
                  </div>
                </div>
              </div>

              {/* Front Overlapping Phone */}
              <div className="absolute right-0 bottom-0 w-[225px] h-[405px] rounded-[32px] bg-neutral-950 p-2.5 shadow-2xl border border-black/30">
                <div className="w-full h-full rounded-[24px] bg-white overflow-hidden flex flex-col relative">
                  <div className="p-5 bg-[#D92B52] text-white">
                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-90">
                      Adambridge Reach
                    </div>
                    <div className="text-2xl font-bold tabular-nums mt-1">
                      10,000+
                    </div>
                    <div className="text-xs opacity-90">
                      Retail & Partner Stores
                    </div>
                  </div>
                  <div className="p-4 space-y-3 flex-1 bg-neutral-50">
                    {[
                      {title: 'Babylu Line', metric: 'Active'},
                      {title: 'John Pilot', metric: 'Active'},
                      {title: 'Zaiyara', metric: 'Active'},
                      {title: 'Career Hub', metric: '100+ Staff'},
                    ].map((row) => (
                      <div
                        key={row.title}
                        className="flex items-center justify-between text-xs pb-2 border-b border-black/10"
                      >
                        <span className="font-bold text-black">
                          {row.title}
                        </span>
                        <span className="font-normal text-neutral-600 tabular-nums">
                          {row.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openPlatformModal(floorTrackApp, 'Get App')}
                    aria-label="Get Adambridge FloorTrack app"
                    className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-[#D92B52] text-white flex items-center justify-center shadow-md hover:bg-[#be2144] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: WHY CHOOSE US + Interactive Accordion */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-black">
              Why Choose Us
            </h2>
            <div aria-hidden="true" className="w-10 h-0.5 bg-[#D92B52] mt-4 mb-8" />

            <div className="space-y-3">
              {WHY_CHOOSE_ACCORDION.map((item) => {
                const isOpen = openAccordionId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-black/10 transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenAccordionId(isOpen ? '' : item.id)
                      }
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-neutral-50 transition-colors"
                    >
                      <span
                        className={`text-sm font-bold ${
                          isOpen ? 'text-[#D92B52]' : 'text-black'
                        }`}
                      >
                        {item.title}
                      </span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#D92B52] shrink-0" />
                      ) : (
                        <Plus className="w-4 h-4 text-black shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 border-t border-black/5 space-y-4">
                        <p className="text-xs sm:text-sm font-normal text-neutral-600 leading-relaxed">
                          {item.body}
                        </p>
                        {item.ctaLabel && (
                          <button
                            type="button"
                            onClick={() =>
                              openPlatformModal(floorTrackApp, item.ctaLabel)
                            }
                            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-[#D92B52] text-white hover:bg-[#be2144] transition-colors cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>{item.ctaLabel}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Dark Atmospheric "SCREENSHOTS" 3-Phone Showcase */}
      <section className="relative py-20 lg:py-24 bg-neutral-950 text-white overflow-hidden border-b border-white/15">
        <img
          src="/src/assets/images/appstore_screens_backdrop_1795940507291.jpg"
          alt="Alpine mountain twilight backdrop for application screenshots"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-4xl font-bold uppercase tracking-widest text-white">
              Screenshots
            </h2>
            <div
              aria-hidden="true"
              className="w-10 h-0.5 bg-white/80 mx-auto my-4"
            />
            <p className="text-xs sm:text-sm font-normal text-neutral-300">
              Preview our three flagship internal and retail applications
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-5xl mx-auto">
            {/* Phone 1: White Bezel — ADB FloorTrack */}
            <div className="mx-auto w-[250px] rounded-[32px] bg-white p-3 shadow-2xl text-black">
              <div className="w-12 h-1 rounded-full bg-neutral-300 mx-auto mb-3" />
              <div className="rounded-[20px] bg-neutral-950 text-white overflow-hidden border border-black/15">
                <div className="p-4 bg-[#1c2331] border-b border-white/10">
                  <div className="text-[10px] uppercase tracking-widest text-neutral-400">
                    Operations
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {floorTrackApp.name}
                  </div>
                </div>
                <div className="p-4 space-y-2.5 text-xs">
                  {floorTrackApp.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="p-2.5 bg-white/5 border border-white/10 flex items-start gap-2"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#D92B52] shrink-0 mt-0.5" />
                      <span className="text-neutral-200">{cap}</span>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      openPlatformModal(floorTrackApp, 'FloorTrack Details')
                    }
                    className="w-full mt-2 py-2 text-[11px] font-bold uppercase tracking-widest bg-[#D92B52] text-white hover:bg-[#be2144] transition-colors cursor-pointer"
                  >
                    Open Specs
                  </button>
                </div>
              </div>
            </div>

            {/* Phone 2: Dark Bezel — Trade Connect */}
            <div className="mx-auto w-[250px] rounded-[32px] bg-neutral-900 p-3 shadow-2xl border border-white/20 text-white">
              <div className="w-12 h-1 rounded-full bg-neutral-700 mx-auto mb-3" />
              <div className="rounded-[20px] bg-neutral-950 overflow-hidden border border-white/10">
                <div className="p-4 bg-[#D92B52]">
                  <div className="text-[10px] uppercase tracking-widest text-white/85">
                    Retail & B2B
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {featuredTradeApp.name}
                  </div>
                </div>
                <div className="p-4 space-y-2.5 text-xs">
                  {featuredTradeApp.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="p-2.5 bg-white/5 border border-white/10 flex items-start gap-2"
                    >
                      <Store className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span className="text-neutral-200">{cap}</span>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      openPlatformModal(featuredTradeApp, 'Trade Connect Access')
                    }
                    className="w-full mt-2 py-2 text-[11px] font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Open Specs
                  </button>
                </div>
              </div>
            </div>

            {/* Phone 3: Dark Bezel — Career Hub */}
            <div className="mx-auto w-[250px] rounded-[32px] bg-neutral-900 p-3 shadow-2xl border border-white/20 text-white">
              <div className="w-12 h-1 rounded-full bg-neutral-700 mx-auto mb-3" />
              <div className="rounded-[20px] bg-white text-black overflow-hidden">
                <div className="p-4 bg-black text-white">
                  <div className="text-[10px] uppercase tracking-widest text-neutral-400">
                    Workforce
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    {careerHubApp.name}
                  </div>
                </div>
                <div className="p-4 space-y-2.5 text-xs">
                  {careerHubApp.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="p-2.5 bg-neutral-100 border border-black/10 flex items-start gap-2"
                    >
                      <Users className="w-3.5 h-3.5 text-[#D92B52] shrink-0 mt-0.5" />
                      <span className="text-neutral-800">{cap}</span>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      openPlatformModal(careerHubApp, 'Career Hub Access')
                    }
                    className="w-full mt-2 py-2 text-[11px] font-bold uppercase tracking-widest bg-[#D92B52] text-white hover:bg-[#be2144] transition-colors cursor-pointer"
                  >
                    Open Specs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform / Access Request Modal */}
      {modalApp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appstore-modal-title"
          onClick={() => setModalApp(null)}
        >
          <div
            className="w-full max-w-lg bg-white text-black border border-black/20 p-6 sm:p-8 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-black/15">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#D92B52] mb-1">
                  {modalApp.platformLabel} · {modalApp.product.platform}
                </p>
                <h2
                  id="appstore-modal-title"
                  className="text-xl sm:text-2xl font-bold text-black"
                >
                  {modalApp.product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setModalApp(null)}
                aria-label="Close application details"
                className="w-10 h-10 flex items-center justify-center border border-black/20 text-black hover:bg-black hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm font-normal text-neutral-700 leading-relaxed mb-5">
              {modalApp.product.details}
            </p>

            <ul className="space-y-2 mb-6">
              {modalApp.product.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm font-normal text-black"
                >
                  <Check className="w-4 h-4 text-[#D92B52] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            {requestConfirmed && (
              <div className="p-4 bg-neutral-100 border border-black/15 text-xs font-normal text-neutral-800 leading-relaxed mb-5">
                Enterprise & partner builds are provisioned by our Valanchery
                Application Development Team. Reach us directly at{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-bold text-black underline"
                >
                  {COMPANY_INFO.email}
                </a>{' '}
                or{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-bold text-black underline tabular-nums"
                >
                  {COMPANY_INFO.rawPhone}
                </a>
                .
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/15">
              <button
                type="button"
                onClick={() => setRequestConfirmed(true)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-[#D92B52] text-white hover:bg-[#be2144] transition-colors cursor-pointer"
              >
                Request Access Link
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalApp(null);
                  onContactTeam();
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest border border-black/25 text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                Contact Dev Team
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
