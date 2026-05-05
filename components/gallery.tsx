import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&auto=format&fit=crop&q=80",
    alt: "Beautiful lawn before and after",
    className: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1629196914168-f40b6d54d5b4?w=600&auto=format&fit=crop&q=80",
    alt: "Garden landscaping",
  },
  {
    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&auto=format&fit=crop&q=80",
    alt: "Manicured yard",
  },
  {
    src: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=600&auto=format&fit=crop&q=80",
    alt: "Trimmed hedges",
  },
  {
    src: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&auto=format&fit=crop&q=80",
    alt: "Green lawn care",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-[100px] px-[5%] bg-white">
      <div className="mb-12 reveal">
        <div className="text-xs tracking-[4px] uppercase font-bold text-green-bright mb-3">
          Our Work
        </div>
        <h2 className="font-[var(--font-heading)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.5px]">
          Before & After Results
        </h2>
        <p className="text-[17px] text-text-muted leading-relaxed font-light max-w-[600px] mt-4">
          See the difference professional lawn care makes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className={`rounded-[10px] overflow-hidden bg-green-dark relative flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-[1.02] group ${
              index === 0 ? "md:col-span-2 md:row-span-2 h-[496px]" : "h-[240px]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover group-hover:scale-[1.08] transition-transform duration-400"
            />
            <div className="absolute inset-0 bg-[rgba(20,40,8,0)] group-hover:bg-[rgba(20,40,8,0.3)] transition-colors duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}
