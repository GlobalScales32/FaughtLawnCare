const steps = [
  {
    num: 1,
    title: "Contact Us",
    text: "Call or fill out our form. We'll gather some quick info about your property and what you need.",
  },
  {
    num: 2,
    title: "Free Estimate",
    text: "We'll come by for a quick look and give you a straightforward, no-pressure quote — completely free.",
  },
  {
    num: 3,
    title: "We Get to Work",
    text: "Our crew arrives on schedule with professional equipment and handles everything top to bottom.",
  },
  {
    num: 4,
    title: "Enjoy Your Yard",
    text: "Step outside and love what you see. We stand behind our work and will always make things right.",
  },
];

export default function Process() {
  return (
    <section className="bg-white py-[100px] px-[5%] text-center">
      <div className="mb-16 reveal">
        <div className="text-xs tracking-[4px] uppercase font-bold text-green-bright mb-3">
          How It Works
        </div>
        <h2 className="font-[var(--font-heading)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.5px]">
          Getting Started Is Easy
        </h2>
        <p className="text-[17px] text-text-muted leading-relaxed font-light max-w-[600px] mx-auto mt-4">
          Four simple steps to a beautiful lawn {"you'll"} be proud of.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative process-line">
        {steps.map((step, index) => (
          <div key={index} className="relative z-[1] reveal">
            <div className="w-14 h-14 bg-green-bright rounded-full flex items-center justify-center font-[var(--font-heading)] text-[22px] font-bold text-white mx-auto mb-5 border-4 border-white shadow-[0_0_0_2px_var(--color-green-bright)]">
              {step.num}
            </div>
            <h3 className="font-[var(--font-heading)] text-lg font-semibold text-green-dark mb-2">
              {step.title}
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
