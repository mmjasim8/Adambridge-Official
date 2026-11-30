import {useState} from 'react';
import {Quote, ChevronLeft, ChevronRight} from 'lucide-react';
import {TESTIMONIALS} from '../data/companyData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <section className="py-20 bg-black border-b border-white/15">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Circular Monochrome Quote Emblem (Matching Ref Screenshot 8) */}
        <div className="w-12 h-12 mx-auto rounded-full border border-white/40 flex items-center justify-center text-white mb-8">
          <Quote className="w-5 h-5" strokeWidth={1.75} />
        </div>

        <blockquote className="text-base sm:text-lg font-normal text-neutral-200 leading-relaxed mb-6">
          “{current.quote}”
        </blockquote>

        <div className="text-sm font-bold text-white mb-1">
          {current.author}
        </div>
        <div className="text-xs font-normal text-neutral-400 mb-8">
          {current.role} · {current.organization}
        </div>

        {/* Carousel Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-white'
                    : 'bg-white/25 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
