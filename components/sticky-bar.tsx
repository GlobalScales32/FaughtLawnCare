import Link from "next/link";

interface StickyBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export default function StickyBar({ visible, onDismiss }: StickyBarProps) {
  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[999] bg-green-dark border-t-2 border-green-bright px-[5%] py-3 flex items-center justify-between flex-wrap gap-3 shadow-[0_-4px_32px_rgba(0,0,0,0.35)] transition-transform duration-500 ${
        visible ? "sticky-bar-visible" : "sticky-bar-hidden"
      }`}
      style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
    >
      <div className="font-[var(--font-heading)] text-lg text-white font-semibold tracking-[0.5px]">
        Ready for a <span className="text-green-light">pristine lawn?</span> We serve Jasper & surrounding areas.
      </div>

      <div className="flex gap-3 items-center">
        <Link
          href="tel:8707544654"
          className="font-[var(--font-heading)] text-xl text-green-light no-underline font-bold tracking-[1px] flex items-center gap-2"
        >
          <span role="img" aria-label="phone">📞</span> (870) 754-4654
        </Link>
        <Link
          href="#contact"
          className="bg-green-bright text-white px-[22px] py-[10px] rounded font-[var(--font-heading)] text-sm font-bold tracking-[1px] uppercase no-underline hover:bg-green-light transition-colors"
        >
          Free Quote
        </Link>
        <button
          onClick={onDismiss}
          className="bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] text-[rgba(255,255,255,0.7)] w-[30px] h-[30px] rounded-full flex items-center justify-center cursor-pointer text-base hover:bg-[rgba(255,255,255,0.2)] hover:text-white transition-colors"
          title="Close"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
