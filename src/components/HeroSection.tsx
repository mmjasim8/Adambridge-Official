import {useState} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {HERO_SLIDES} from '../data/companyData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({onNavigate}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[560px] lg:min-h-[680px] flex items-center justify-center bg-black overflow-hidden border-b border-white/15"
    >
      {/* Background Flat-Lay Monochrome Photography */}
      <img
        src={currentSlide.image}
        alt={currentSlide.headline}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55 transition-opacity duration-300"
      />
      {/* Measured Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85"
      />

      {/* Previous Slide Button */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-black/70 border border-white/30 text-white hover:bg-white hover:text-black transition-colors duration-150 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Next Slide Button */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center bg-black/70 border border-white/30 text-white hover:bg-white hover:text-black transition-colors duration-150 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Centered Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6"
          style={{textWrap: 'balance'}}
        >
          {currentSlide.headline}
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg font-normal text-neutral-200 leading-relaxed mb-10">
          {currentSlide.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              onNavigate(slideIndex === 0 ? 'services' : 'portfolio')
            }
            className="px-7 py-3.5 text-xs font-bold uppercase tracking-widest bg-white text-black border border-white hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {currentSlide.primaryCta}
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate(slideIndex === 0 ? 'contact' : 'about')
            }
            className="px-7 py-3.5 text-xs font-bold uppercase tracking-widest bg-transparent text-white border border-white hover:bg-white hover:text-black transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {currentSlide.secondaryCta}
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="mt-12 flex items-center justify-center gap-3">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-1.5 transition-all duration-150 cursor-pointer ${
                idx === slideIndex
                  ? 'w-10 bg-white'
                  : 'w-5 bg-white/35 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
