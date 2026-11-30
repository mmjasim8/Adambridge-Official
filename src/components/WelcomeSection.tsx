import {useState} from 'react';
import {Shirt, GraduationCap, Code2, X, Check} from 'lucide-react';
import {WELCOME_PILLARS, type WelcomePillar} from '../data/companyData';
import SectionHeading from './SectionHeading';

const PILLAR_ICONS = {
  'garments-production': Shirt,
  'career-programs': GraduationCap,
  'app-development-team': Code2,
};

interface WelcomeSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function WelcomeSection({onNavigate}: WelcomeSectionProps) {
  const [activePillar, setActivePillar] = useState<WelcomePillar | null>(null);

  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-black border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Welcome to Adambridge"
          subtitle="Incorporated in Kerala (CIN: U17299KL2021PTC067793), Adambridge Private Limited is a garments manufacturing company powered by structured career development programs and a dedicated in-house application development team."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {WELCOME_PILLARS.map((pillar) => {
            const IconComponent =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Shirt;
            const isHighlighted = Boolean(pillar.highlighted);

            return (
              <div
                key={pillar.id}
                className="flex flex-col items-center text-center px-4 py-6 border border-white/10 bg-neutral-950"
              >
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center border mb-6 transition-colors duration-150 ${
                    isHighlighted
                      ? 'bg-white text-black border-white'
                      : 'bg-black text-white border-white/30'
                  }`}
                >
                  <IconComponent className="w-8 h-8" strokeWidth={1.75} />
                </div>

                <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4">
                  {pillar.title}
                </h3>

                <p className="text-sm font-normal text-neutral-300 leading-relaxed mb-8 flex-1 max-w-xs">
                  {pillar.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setActivePillar(pillar)}
                  className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isHighlighted
                      ? 'bg-white text-black border-white hover:bg-neutral-200'
                      : 'bg-transparent text-white border-white/40 hover:bg-white hover:text-black hover:border-white'
                  }`}
                >
                  Learn More
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pillar Detail Modal */}
      {activePillar && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pillar-modal-title"
          onClick={() => setActivePillar(null)}
        >
          <div
            className="w-full max-w-lg bg-neutral-950 border border-white/25 p-6 sm:p-8 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-white/15">
              <div>
                <p className="text-xs font-normal uppercase tracking-widest text-neutral-400 mb-1">
                  Adambridge Division
                </p>
                <h3
                  id="pillar-modal-title"
                  className="text-xl font-bold text-white"
                >
                  {activePillar.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePillar(null)}
                aria-label="Close modal"
                className="w-10 h-10 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm font-normal text-neutral-200 leading-relaxed mb-6">
              {activePillar.details}
            </p>

            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">
                Key Focus Areas
              </h4>
              <ul className="space-y-2.5">
                {activePillar.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm font-normal text-white"
                  >
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActivePillar(null)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest border border-white/30 text-white hover:border-white transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setActivePillar(null);
                  onNavigate('contact');
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
