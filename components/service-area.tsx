import Link from "next/link";

const cities = [
  { name: "Jasper", primary: true },
  { name: "Harrison" },
  { name: "Boxley Valley" },
  { name: "Ponca" },
  { name: "Vendor" },
  { name: "Marble Falls" },
  { name: "Parthenon" },
  { name: "+ More" },
];

export default function ServiceArea() {
  return (
    <section
      id="service-area"
      className="bg-[#f0ede6] py-[100px] px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
    >
      <div className="bg-white rounded-2xl overflow-hidden border-2 border-green-pale aspect-[4/3] flex items-center justify-center relative reveal">
        <div className="flex flex-col items-center justify-center gap-3 text-green-mid text-center p-8">
          <div className="text-[56px]">📍</div>
          <div className="font-[var(--font-heading)] text-xl text-green-dark font-semibold">
            Jasper, Arkansas & Surrounding Areas
          </div>
          <div className="text-[13px] text-text-muted">Newton County & Beyond</div>
        </div>
      </div>

      <div className="reveal">
        <div className="text-xs tracking-[4px] uppercase font-bold text-green-bright mb-3">
          Service Area
        </div>
        <h2 className="font-[var(--font-heading)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.5px]">
          We Serve Jasper & the Surrounding Region
        </h2>
        <p className="text-[17px] text-text-muted leading-relaxed font-light max-w-[600px] mt-4">
          Proudly serving homeowners and businesses throughout Newton County and the surrounding communities in Northwest Arkansas.
        </p>

        <div className="flex flex-wrap gap-[10px] mt-6">
          {cities.map((city, index) => (
            <span
              key={index}
              className="bg-[rgba(74,158,42,0.1)] border border-[rgba(74,158,42,0.3)] text-green-mid text-[13px] font-bold px-4 py-2 rounded-full tracking-[0.5px]"
            >
              {city.primary && "📍 "}
              {city.name}
            </span>
          ))}
        </div>

        <div className="mt-8 p-6 bg-[rgba(74,158,42,0.08)] border-l-4 border-green-bright rounded-r-lg">
          <div className="font-[var(--font-heading)] text-base text-green-dark font-semibold mb-1.5">
            Not sure if we cover your area?
          </div>
          <div className="text-sm text-text-muted mb-4">
            Give us a call — {"we'll"} let you know right away and may still be able to help!
          </div>
          <Link
            href="tel:8707544654"
            className="inline-flex items-center gap-[10px] bg-green-bright text-white font-[var(--font-heading)] text-sm tracking-[1px] font-semibold px-6 py-3 rounded uppercase no-underline hover:bg-green-light hover:-translate-y-0.5 transition-all"
          >
            <span role="img" aria-label="phone">📞</span> Call (870) 754-4654
          </Link>
        </div>
      </div>
    </section>
  );
}
