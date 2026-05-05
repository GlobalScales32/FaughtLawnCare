import Image from "next/image";
import Link from "next/link";

const services = [
  {
    icon: "✂️",
    title: "Lawn Mowing & Maintenance",
    description:
      "Regular mowing, edging, trimming, and blowing to keep your lawn looking sharp and well-maintained week after week.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=600&auto=format&fit=crop&q=80",
    bg: "#142e0a",
  },
  {
    icon: "🌱",
    title: "Landscaping & Design",
    description:
      "Complete landscape design and installation — from planting beds to decorative stone, we transform your outdoor space.",
    image:
      "https://images.unsplash.com/photo-1629196914168-f40b6d54d5b4?w=600&auto=format&fit=crop&q=80",
    bg: "#1a3810",
  },
  {
    icon: "🍂",
    title: "Seasonal Cleanup",
    description:
      "Spring and fall cleanup services including leaf removal, debris clearing, and getting your yard ready for the season ahead.",
    image:
      "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=600&auto=format&fit=crop&q=80",
    bg: "#162a0c",
  },
  {
    icon: "🌳",
    title: "Tree & Shrub Trimming",
    description:
      "Professional pruning and shaping of trees, bushes, and hedges to maintain healthy growth and clean appearance.",
    image:
      "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=600&auto=format&fit=crop&q=80",
    bg: "#122408",
  },
  {
    icon: "🪨",
    title: "Mulching & Bed Work",
    description:
      "Mulch installation and edging for garden beds that look polished, retain moisture, and reduce weed growth naturally.",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80",
    bg: "#1e3a0e",
  },
  {
    icon: "🏡",
    title: "Full Property Care",
    description:
      "Comprehensive property maintenance packages — everything from mowing to full landscaping covered in one convenient service.",
    image:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&auto=format&fit=crop&q=80",
    bg: "#0f2206",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream py-[100px] px-[5%]">
      <div className="max-w-[600px] mb-16 reveal">
        <div className="text-xs tracking-[4px] uppercase font-bold text-green-bright mb-3">
          What We Offer
        </div>
        <h2 className="font-[var(--font-heading)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.5px]">
          Complete Lawn Care <br />& Landscaping Services
        </h2>
        <p className="text-[17px] text-text-muted leading-relaxed font-light max-w-[600px] mt-4">
          From routine maintenance to complete yard transformations — we handle it all so you {"don't"} have to.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden transition-all duration-300 border border-[rgba(0,0,0,0.06)] shadow-[0_2px_12px_rgba(0,0,0,0.05)] hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(45,106,26,0.15)] hover:border-green-bright reveal"
          >
            <div
              className="h-[200px] relative overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: service.bg }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(20,40,8,0.7)] to-transparent" />
            </div>
            <div className="p-7">
              <div className="w-12 h-12 bg-[rgba(74,158,42,0.12)] rounded-[10px] flex items-center justify-center text-[22px] mb-4">
                {service.icon}
              </div>
              <h3 className="font-[var(--font-heading)] text-[22px] font-semibold text-green-dark mb-2 tracking-[0.3px]">
                {service.title}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed mb-5">
                {service.description}
              </p>
              <Link
                href="#contact"
                className="text-[13px] font-bold text-green-bright no-underline uppercase tracking-[1.5px] inline-flex items-center gap-1.5 hover:text-green-mid"
              >
                Get a Quote →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
