import Link from "next/link";

const services = [
  "Lawn Mowing",
  "Landscaping",
  "Seasonal Cleanup",
  "Tree Trimming",
  "Mulching",
  "Full Property Care",
];

const quickLinks = [
  { name: "About Us", href: "#why-us" },
  { name: "Our Work", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Service Area", href: "#service-area" },
  { name: "Free Quote", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0d1f06] pt-16 pb-8 px-[5%]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div>
          <div className="font-[var(--font-heading)] text-2xl font-bold text-white mb-2">
            FAUGHT LAWN CARE
          </div>
          <div className="text-xs tracking-[4px] text-green-light uppercase mb-5">
            LOYAL · LOCAL · TRUSTED
          </div>
          <p className="text-sm text-[rgba(255,255,255,0.45)] leading-relaxed mb-6">
            Professional lawn care and landscaping services serving Jasper, Arkansas and the surrounding communities. Family owned, locally operated.
          </p>
          <Link
            href="tel:8707544654"
            className="flex items-center gap-[10px] text-green-light no-underline font-[var(--font-heading)] text-xl font-semibold tracking-[1px] hover:text-white transition-colors"
          >
            <span role="img" aria-label="phone">📞</span> (870) 754-4654
          </Link>
        </div>

        {/* Services */}
        <div>
          <div className="font-[var(--font-heading)] text-sm font-semibold text-white tracking-[2px] uppercase mb-5 pb-3 border-b border-[rgba(255,255,255,0.1)]">
            Services
          </div>
          <ul className="list-none">
            {services.map((service, index) => (
              <li key={index} className="mb-3">
                <Link
                  href="#services"
                  className="text-[rgba(255,255,255,0.45)] no-underline text-sm hover:text-green-light transition-colors flex items-center gap-2"
                >
                  → {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-[var(--font-heading)] text-sm font-semibold text-white tracking-[2px] uppercase mb-5 pb-3 border-b border-[rgba(255,255,255,0.1)]">
            Quick Links
          </div>
          <ul className="list-none">
            {quickLinks.map((link, index) => (
              <li key={index} className="mb-3">
                <Link
                  href={link.href}
                  className="text-[rgba(255,255,255,0.45)] no-underline text-sm hover:text-green-light transition-colors flex items-center gap-2"
                >
                  → {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="font-[var(--font-heading)] text-sm font-semibold text-white tracking-[2px] uppercase mb-5 pb-3 border-b border-[rgba(255,255,255,0.1)]">
            Contact
          </div>
          <ul className="list-none">
            <li className="mb-3">
              <Link
                href="tel:8707544654"
                className="text-[rgba(255,255,255,0.45)] no-underline text-sm hover:text-green-light transition-colors flex items-center gap-2"
              >
                📞 (870) 754-4654
              </Link>
            </li>
            <li className="mb-3">
              <span className="text-[rgba(255,255,255,0.45)] text-sm flex items-center gap-2">
                📍 Jasper, Arkansas
              </span>
            </li>
            <li className="mb-3">
              <span className="text-[rgba(255,255,255,0.45)] text-sm flex items-center gap-2">
                ⏰ Mon–Sat: 7AM–6PM
              </span>
            </li>
          </ul>

          <div className="mt-6">
            <div className="font-[var(--font-heading)] text-sm font-semibold text-white tracking-[2px] uppercase mb-2">
              Follow Us
            </div>
            <div className="flex gap-[10px] mt-2">
              <Link
                href="#"
                className="w-9 h-9 bg-[rgba(74,158,42,0.15)] border border-[rgba(74,158,42,0.3)] rounded-md flex items-center justify-center text-base no-underline text-green-light hover:bg-[rgba(74,158,42,0.3)] transition-colors"
              >
                f
              </Link>
              <Link
                href="#"
                className="w-9 h-9 bg-[rgba(74,158,42,0.15)] border border-[rgba(74,158,42,0.3)] rounded-md flex items-center justify-center text-sm no-underline text-green-light hover:bg-[rgba(74,158,42,0.3)] transition-colors"
              >
                ig
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[rgba(255,255,255,0.08)] pt-6 flex items-center justify-between flex-wrap gap-4">
        <div className="text-[13px] text-[rgba(255,255,255,0.3)]">
          © 2025 Faught Lawn Care · Jasper, Arkansas · All Rights Reserved
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-1.5 bg-[rgba(74,158,42,0.15)] border border-[rgba(74,158,42,0.25)] px-3.5 py-1.5 rounded-full text-[11px] text-green-light font-bold tracking-[1px] uppercase">
            ✓ Licensed & Insured
          </div>
          <div className="flex items-center gap-1.5 bg-[rgba(74,158,42,0.15)] border border-[rgba(74,158,42,0.25)] px-3.5 py-1.5 rounded-full text-[11px] text-green-light font-bold tracking-[1px] uppercase">
            ⭐ 5-Star Rated
          </div>
        </div>
      </div>
    </footer>
  );
}
