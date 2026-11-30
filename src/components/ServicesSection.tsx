import {Shirt, ShieldCheck, GraduationCap, Code2} from 'lucide-react';
import {CORE_SERVICES} from '../data/companyData';
import SectionHeading from './SectionHeading';

const SERVICE_ICONS = {
  'garments-manufacturing': Shirt,
  'fabric-quality': ShieldCheck,
  'career-development': GraduationCap,
  'application-team': Code2,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 lg:py-24 bg-neutral-950 border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Operations"
          subtitle="Core garments manufacturing operations paired with structured career development programs and an internal application development team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 2x2 Operations Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CORE_SERVICES.map((service) => {
              const IconComponent =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ??
                Shirt;

              return (
                <div
                  key={service.id}
                  className="p-6 bg-black border border-white/15 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 flex items-center justify-center border border-white/25 text-white shrink-0">
                        <IconComponent className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                        {service.number} {service.title}
                      </h3>
                    </div>

                    <div className="w-10 h-px bg-white/30 mb-4" />

                    <p className="text-sm font-normal text-neutral-300 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Monochrome Garment Tailoring Image */}
          <div className="lg:col-span-5 relative min-h-[300px] border border-white/15 overflow-hidden bg-black">
            <img
              src="/src/assets/images/service_garments_tailoring_1795794417004.jpg"
              alt="Garments manufacturing fabric bolts, tailoring shears, and stitching craft"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
