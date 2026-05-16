export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0a0a0a]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight animate-fade-in-up">
          I design because punching
          <br />
          <span className="text-muted"> people is frowned upon</span>
        </h1>

        <div className="mt-12 animate-fade-in-up animation-delay-200">
          <div className="inline-flex flex-col items-center gap-1">
            <span className="text-lg sm:text-xl font-semibold">
              Lead Product Designer
            </span>
            <span className="text-muted text-base">Swiggy</span>
          </div>
        </div>

        <div className="mt-16 animate-fade-in-up animation-delay-400">
          <h2 className="text-2xl sm:text-3xl font-bold">Jeevanshu Narang</h2>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-muted"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
