import Image from "next/image";
import Link from "next/link";

const points = [
  {
    title: "Reliable & On Time, Every Time",
    text: "We show up when we say we will. No excuses, no surprises — just consistent, dependable service you can count on.",
  },
  {
    title: "Locally Owned & Community Focused",
    text: "Born and raised in the area — we care about our community and treat every customer like a neighbor, because you are.",
  },
  {
    title: "Professional Equipment & Techniques",
    text: "Commercial-grade equipment and proven methods ensure a quality result that looks professional every single visit.",
  },
  {
    title: "100% Satisfaction Guaranteed",
    text: "If you're not happy, we'll make it right. Your satisfaction isn't just a promise — it's our standard.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="bg-green-dark py-[100px] px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
    >
      <div className="relative reveal">
        <div className="w-full aspect-[4/3] bg-[#2a4a1a] rounded-xl overflow-hidden relative">
          <Image
            src="https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=800&auto=format&fit=crop&q=80"
            alt="Lawn care team at work"
            fill
            className="object-cover rounded-xl"
          />
        </div>
        <div className="hidden lg:block absolute -bottom-7 -right-7 w-[45%] aspect-square bg-green-mid rounded-xl border-4 border-green-dark overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop&q=80"
            alt="Professional mowing"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="reveal">
        <div className="text-xs tracking-[4px] uppercase font-bold text-green-light mb-3">
          Why Faught Lawn Care
        </div>
        <h2 className="font-[var(--font-heading)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.5px] text-white">
          {"Jasper's"} Most Trusted Lawn Care Professionals
        </h2>
        <p className="text-base text-[rgba(255,255,255,0.65)] leading-relaxed my-6 font-light">
          {"We're"} not a big corporate company — {"we're"} your neighbors. Faught Lawn Care is locally owned and operated right here in Jasper, Arkansas, and we take pride in every yard we touch.
        </p>

        <div className="flex flex-col gap-5 mb-10">
          {points.map((point, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="w-8 h-8 bg-[rgba(74,158,42,0.2)] border border-green-bright rounded-md flex items-center justify-center text-green-light text-base shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <div className="font-[var(--font-heading)] text-[17px] font-semibold text-white mb-1">
                  {point.title}
                </div>
                <div className="text-sm text-[rgba(255,255,255,0.55)] leading-relaxed">
                  {point.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="tel:8707544654"
          className="inline-flex items-center gap-[10px] bg-green-bright text-white font-[var(--font-heading)] text-base tracking-[1px] font-semibold px-9 py-[18px] rounded uppercase no-underline border-2 border-green-bright hover:bg-green-light hover:border-green-light hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(74,158,42,0.4)] transition-all"
        >
          <span role="img" aria-label="phone">📞</span> Call Us Today
        </Link>
      </div>
    </section>
  );
}
