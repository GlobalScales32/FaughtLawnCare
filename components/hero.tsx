import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0d1f06] flex flex-col items-center justify-center text-center px-[5%] pt-[100px] pb-[80px] relative overflow-hidden hero-pattern">
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="https://videos.pexels.com/video-files/5176975/5176975-uhd_2560_1440_30fps.mp4" type="video/mp4" />
      </video>

      {/* Tint overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(5,15,2,0.72)] via-[rgba(10,28,5,0.65)] to-[rgba(5,15,2,0.80)] z-[1] pointer-events-none" />

      {/* Content */}
      <div className="relative z-[3] flex flex-col items-center">
        <div className="inline-flex items-center gap-2 bg-[rgba(74,158,42,0.2)] border border-green-bright text-green-pale text-xs tracking-[3px] uppercase px-5 py-2 rounded-full mb-7 font-bold animate-fadeUp">
          <span role="img" aria-label="star">⭐</span> {"Jasper's #1 Rated Lawn Care"}
        </div>

        <h1 className="font-[var(--font-heading)] text-[clamp(48px,8vw,96px)] font-bold text-white leading-[0.95] tracking-[-1px] mb-2 animate-fadeUp-delay-1">
          FAUGHT
          <span className="text-green-light block">LAWN CARE</span>
        </h1>

        <div className="font-[var(--font-heading)] text-[clamp(14px,2vw,18px)] tracking-[8px] text-green-pale uppercase mb-7 animate-fadeUp-delay-2">
          LOYAL · LOCAL · TRUSTED
        </div>

        <p className="text-lg text-[rgba(255,255,255,0.75)] max-w-[600px] leading-relaxed mb-12 font-light animate-fadeUp-delay-3">
          Professional lawn care services in Jasper, Arkansas. From mowing to full landscaping — we make your property look its absolute best, every single time.
        </p>

        <div className="flex gap-4 flex-wrap justify-center mb-16 animate-fadeUp-delay-4">
          <Link
            href="#contact"
            className="inline-flex items-center gap-[10px] bg-green-bright text-white font-[var(--font-heading)] text-base tracking-[1px] font-semibold px-9 py-[18px] rounded uppercase no-underline border-2 border-green-bright hover:bg-green-light hover:border-green-light hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(74,158,42,0.4)] transition-all"
          >
            <span role="img" aria-label="clipboard">📋</span> Get a Free Quote
          </Link>
          <Link
            href="tel:8707544654"
            className="inline-flex items-center gap-[10px] bg-transparent text-white font-[var(--font-heading)] text-base tracking-[1px] font-semibold px-9 py-[18px] rounded uppercase no-underline border-2 border-[rgba(255,255,255,0.4)] hover:bg-[rgba(255,255,255,0.1)] hover:border-white transition-all"
          >
            <span role="img" aria-label="phone">📞</span> (870) 754-4654
          </Link>
        </div>

        <div className="flex gap-12 flex-wrap justify-center animate-fadeUp-delay-5">
          <div className="text-center">
            <div className="font-[var(--font-heading)] text-4xl font-bold text-green-light leading-none">500+</div>
            <div className="text-xs text-[rgba(255,255,255,0.55)] uppercase tracking-[2px] mt-1">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="font-[var(--font-heading)] text-4xl font-bold text-green-light leading-none">10+</div>
            <div className="text-xs text-[rgba(255,255,255,0.55)] uppercase tracking-[2px] mt-1">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="font-[var(--font-heading)] text-4xl font-bold text-green-light leading-none">5★</div>
            <div className="text-xs text-[rgba(255,255,255,0.55)] uppercase tracking-[2px] mt-1">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="font-[var(--font-heading)] text-4xl font-bold text-green-light leading-none">100%</div>
            <div className="text-xs text-[rgba(255,255,255,0.55)] uppercase tracking-[2px] mt-1">Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[rgba(255,255,255,0.4)] text-[11px] tracking-[2px] uppercase animate-bounce-scroll z-[3]">
        <span>SCROLL</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path
            d="M8 4 L8 20 M3 15 L8 20 L13 15"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.4"
          />
        </svg>
      </div>
    </section>
  );
}
