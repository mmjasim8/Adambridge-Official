import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';

export type ActivePage =
  | 'home'
  | 'company-profile'
  | 'news'
  | 'news-detail'
  | 'career'
  | 'career-apply'
  | 'app-store'
  | 'app-detail'
  | 'admin';

interface NavbarProps {
  activePage: ActivePage;
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: ActivePage) => void;
}

const NAV_LINKS: Array<{
  label: string;
  type: 'section' | 'page';
  target: string;
}> = [
  {label: 'Home', type: 'section', target: 'home'},
  {label: 'About', type: 'section', target: 'about'},
  {label: 'Company Profile', type: 'page', target: 'company-profile'},
  {label: 'Brands', type: 'section', target: 'brands'},
  {label: 'News', type: 'page', target: 'news'},
  {label: 'Contact', type: 'section', target: 'contact'},
  {label: 'App Store', type: 'page', target: 'app-store'},
];

export default function Navbar({
  activePage,
  onNavigateSection,
  onNavigatePage,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item: (typeof NAV_LINKS)[number]) => {
    setMobileOpen(false);
    if (item.type === 'page') {
      onNavigatePage(item.target as ActivePage);
    } else {
      onNavigateSection(item.target);
    }
  };

  const handleCareerClick = () => {
    setMobileOpen(false);
    onNavigatePage('career');
  };

  const isLightChrome =
    activePage === 'career' ||
    activePage === 'career-apply' ||
    activePage === 'app-store' ||
    activePage === 'app-detail' ||
    activePage === 'news' ||
    activePage === 'news-detail';

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-sm border-b transition-colors duration-150 ${
        isLightChrome
          ? 'bg-white/95 border-black/15 text-black'
          : 'bg-black/95 border-white/15 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Official Adambridge Private Limited Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('home');
          }}
          className={`flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isLightChrome
              ? 'focus-visible:outline-black'
              : 'focus-visible:outline-white'
          }`}
          aria-label={COMPANY_INFO.name}
        >
          <img
            src={
              isLightChrome
                ? COMPANY_INFO.darkTextLogoSrc
                : COMPANY_INFO.logoSrc
            }
            alt={COMPANY_INFO.name}
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isPageActive =
              item.type === 'page' &&
              (activePage === item.target ||
                (item.target === 'app-store' && activePage === 'app-detail') ||
                (item.target === 'news' && activePage === 'news-detail'));
            return (
              <a
                key={item.target}
                href={item.type === 'page' ? `/${item.target}` : `/#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className={`text-xs font-bold uppercase tracking-wider xl:tracking-widest transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b ${
                  isLightChrome
                    ? isPageActive
                      ? 'text-black border-black'
                      : 'text-black border-transparent hover:text-black hover:border-black'
                    : isPageActive
                      ? 'text-white border-white'
                      : 'text-neutral-300 border-transparent hover:text-white hover:border-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action — Career button with 13px curve */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCareerClick}
            className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-[13px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isLightChrome
                ? 'bg-black text-white hover:bg-neutral-800 focus-visible:outline-black'
                : 'bg-white text-black hover:bg-neutral-200 focus-visible:outline-white'
            }`}
          >
            Career
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer ${
              isLightChrome
                ? 'text-black border-black/25 hover:border-black'
                : 'text-white border-white/25 hover:border-white'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-t px-4 py-5 ${
            isLightChrome
              ? 'bg-white border-black/15'
              : 'bg-black border-white/15'
          }`}
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isPageActive =
                item.type === 'page' &&
                (activePage === item.target ||
                  (item.target === 'app-store' && activePage === 'app-detail') ||
                  (item.target === 'news' && activePage === 'news-detail'));
              return (
                <a
                  key={item.target}
                  href={item.type === 'page' ? `/${item.target}` : `/#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`px-3 py-3 text-sm font-bold uppercase tracking-widest transition-colors ${
                    isLightChrome
                      ? isPageActive
                        ? 'text-black bg-black/10'
                        : 'text-black hover:bg-black/5'
                      : isPageActive
                        ? 'text-white bg-white/10'
                        : 'text-neutral-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleCareerClick}
              className={`mt-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-widest rounded-[13px] transition-colors cursor-pointer ${
                isLightChrome
                  ? 'bg-black text-white hover:bg-neutral-800'
                  : 'bg-white text-black hover:bg-neutral-200'
              }`}
            >
              Career
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
