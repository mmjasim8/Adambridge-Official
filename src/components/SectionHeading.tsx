interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({title, subtitle}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-14">
      <h2
        className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-white"
        style={{textWrap: 'balance'}}
      >
        {title}
      </h2>

      {/* Minimalist 3-tier horizontal hairline rule inspired by reference layout */}
      <div
        aria-hidden="true"
        className="mt-4 mb-5 flex flex-col items-center justify-center gap-1"
      >
        <span className="block w-14 h-px bg-white/70" />
        <span className="block w-9 h-px bg-white/45" />
        <span className="block w-5 h-px bg-white/30" />
      </div>

      {subtitle && (
        <p className="text-sm sm:text-base font-normal text-neutral-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
