import {MapPin, Phone, Mail, FileText, ArrowUp} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import type {ActivePage} from './Navbar';

interface FooterProps {
  activePage: ActivePage;
  onNavigateSection: (sectionId: string) => void;
  onNavigatePage: (page: ActivePage) => void;
}

export default function Footer({
  activePage,
  onNavigateSection,
  onNavigatePage,
}: FooterProps) {
  const isLightChrome =
    activePage === 'career' ||
    activePage === 'career-apply' ||
    activePage === 'app-store' ||
    activePage === 'app-detail' ||
    activePage === 'news' ||
    activePage === 'news-detail';

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const linkClass = isLightChrome
    ? 'hover:text-black transition-colors'
    : 'hover:text-white transition-colors';

  return (
    <footer
      className={
        isLightChrome ? 'bg-white text-black' : 'bg-black text-white'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Logo */}
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="block mb-1"
            >
              <img
                src={
                  isLightChrome
                    ? COMPANY_INFO.darkTextLogoSrc
                    : COMPANY_INFO.logoSrc
                }
                alt={COMPANY_INFO.name}
                referrerPolicy="no-referrer"
                className="block h-[71px] sm:h-[79px] w-auto max-w-full object-contain"
              />
            </a>
            <p
              className={`text-xs font-normal leading-relaxed mb-2.5 ${
                isLightChrome ? 'text-black' : 'text-neutral-400'
              }`}
            >
              {COMPANY_INFO.name} is a garments manufacturing company in
              Valanchery, Kerala, operating apparel brands, structured career
              development programs, and an internal application development
              team.
            </p>
            <p
              className={`text-xs font-bold tabular-nums ${
                isLightChrome ? 'text-black' : 'text-neutral-300'
              }`}
            >
              CIN: {COMPANY_INFO.cin}
            </p>
          </div>

          {/* Column 2: Footer Menu */}
          <div>
            <h3
              className={`text-xs font-bold uppercase tracking-widest mb-5 ${
                isLightChrome ? 'text-black' : 'text-white'
              }`}
            >
              Footer Menu
            </h3>
            <ul
              className={`space-y-3 text-xs font-normal ${
                isLightChrome ? 'text-black' : 'text-neutral-400'
              }`}
            >
              {[
                {label: 'Home', target: 'home'},
                {label: 'About Us', target: 'about'},
                {label: 'Brands', target: 'brands'},
                {label: 'Operations', target: 'services'},
                {label: 'Contact Us', target: 'contact'},
              ].map((link) => (
                <li key={link.target}>
                  <a
                    href={`/#${link.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.target);
                    }}
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/company-profile"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('company-profile');
                  }}
                  className={linkClass}
                >
                  Company Profile
                </a>
              </li>
              <li>
                <a
                  href="/news"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('news');
                  }}
                  className={linkClass}
                >
                  News
                </a>
              </li>
              <li>
                <a
                  href="/app-store"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('app-store');
                  }}
                  className={linkClass}
                >
                  App Store
                </a>
              </li>
              <li>
                <a
                  href="/career"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('career');
                  }}
                  className={linkClass}
                >
                  Career
                </a>
              </li>
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('admin');
                  }}
                  className={linkClass}
                >
                  Admin Panel
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company Address */}
          <div>
            <h3
              className={`text-xs font-bold uppercase tracking-widest mb-5 ${
                isLightChrome ? 'text-black' : 'text-white'
              }`}
            >
              Company Address
            </h3>
            <ul
              className={`space-y-3.5 text-xs font-normal ${
                isLightChrome ? 'text-black' : 'text-neutral-400'
              }`}
            >
              <li className="flex items-start gap-2.5">
                <MapPin
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isLightChrome ? 'text-black' : 'text-neutral-300'
                  }`}
                />
                <span className="leading-relaxed">
                  Building number : 17/412-A , Moochikal Valanchery PO,
                  Valanchery Kerala - 676552
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className={`w-4 h-4 shrink-0 ${
                    isLightChrome ? 'text-black' : 'text-neutral-300'
                  }`}
                />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className={`${linkClass} tabular-nums`}
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className={`w-4 h-4 shrink-0 ${
                    isLightChrome ? 'text-black' : 'text-neutral-300'
                  }`}
                />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className={linkClass}
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FileText
                  className={`w-4 h-4 shrink-0 ${
                    isLightChrome ? 'text-black' : 'text-neutral-300'
                  }`}
                />
                <span className="tabular-nums">CIN: {COMPANY_INFO.cin}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Core Offerings */}
          <div>
            <h3
              className={`text-xs font-bold uppercase tracking-widest mb-5 ${
                isLightChrome ? 'text-black' : 'text-white'
              }`}
            >
              Core Focus
            </h3>
            <ul
              className={`space-y-3 text-xs font-normal ${
                isLightChrome ? 'text-black' : 'text-neutral-400'
              }`}
            >
              <li>
                <a
                  href="/#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('services');
                  }}
                  className={linkClass}
                >
                  Garments Manufacturing
                </a>
              </li>
              <li>
                <a
                  href="/#brands"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('brands');
                  }}
                  className={linkClass}
                >
                  Apparel Brand Divisions
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('services');
                  }}
                  className={linkClass}
                >
                  Fabric & Quality Assurance
                </a>
              </li>
              <li>
                <a
                  href="/career"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('career');
                  }}
                  className={linkClass}
                >
                  Career Development Programs
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('services');
                  }}
                  className={linkClass}
                >
                  In-House Application Development
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div
        className={`border-t ${
          isLightChrome
            ? 'border-black/15 bg-neutral-50'
            : 'border-white/15 bg-neutral-950'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className={`text-xs font-normal uppercase tracking-widest text-center sm:text-left ${
              isLightChrome ? 'text-black' : 'text-neutral-400'
            }`}
          >
            Copyright © {new Date().getFullYear()} {COMPANY_INFO.name}. All
            Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
              isLightChrome
                ? 'bg-white border-black/25 text-black hover:bg-black hover:text-white'
                : 'bg-black border-white/25 text-white hover:bg-white hover:text-black'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
