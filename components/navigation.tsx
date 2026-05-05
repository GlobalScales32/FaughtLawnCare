import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] bg-black flex items-center justify-between px-[5%] h-[72px] border-b-2 border-green-bright">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-green-bright rounded-lg flex items-center justify-center text-[22px]">
          <span role="img" aria-label="leaf">🌿</span>
        </div>
        <div>
          <div className="font-[var(--font-heading)] text-xl font-semibold text-white tracking-[0.5px] leading-tight">
            FAUGHT LAWN CARE
          </div>
          <div className="text-[10px] text-green-light tracking-[3px] font-light">
            LOYAL · LOCAL · TRUSTED
          </div>
        </div>
      </div>
      <ul className="hidden md:flex items-center gap-8 list-none">
        <li>
          <Link
            href="#services"
            className="text-white no-underline text-sm tracking-[1px] uppercase font-bold hover:text-green-light transition-colors"
          >
            Services
          </Link>
        </li>
        <li>
          <Link
            href="#why-us"
            className="text-white no-underline text-sm tracking-[1px] uppercase font-bold hover:text-green-light transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="#gallery"
            className="text-white no-underline text-sm tracking-[1px] uppercase font-bold hover:text-green-light transition-colors"
          >
            Gallery
          </Link>
        </li>
        <li>
          <Link
            href="#service-area"
            className="text-white no-underline text-sm tracking-[1px] uppercase font-bold hover:text-green-light transition-colors"
          >
            Service Area
          </Link>
        </li>
        <li>
          <Link
            href="#contact"
            className="bg-green-bright text-white px-[22px] py-[10px] rounded font-bold hover:bg-green-light hover:text-green-dark transition-colors"
          >
            Get a Quote
          </Link>
        </li>
      </ul>
    </nav>
  );
}
