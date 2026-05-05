const testimonials = [
  {
    quote:
      "Faught Lawn Care has been taking care of our yard for two seasons now and we couldn't be happier. They're always on time, do a fantastic job, and are super easy to work with. Our lawn has never looked this good!",
    name: "Sarah H.",
    location: "Jasper, AR",
    initials: "SH",
  },
  {
    quote:
      "Called for a quote on Monday, they were out by Wednesday. The crew was professional, thorough, and left the property looking immaculate. Fair pricing too. Highly recommend to anyone in the area!",
    name: "Mike R.",
    location: "Jasper, AR",
    initials: "MR",
  },
  {
    quote:
      "I've used several lawn services over the years and Faught is the best by far. Reliable, honest, and they genuinely care about doing a good job. My yard is the nicest on the block now!",
    name: "Teresa W.",
    location: "Harrison, AR",
    initials: "TW",
  },
  {
    quote:
      "Amazing work on our overgrown backyard. They transformed it completely — what felt like an impossible job they handled in a few hours. Will absolutely be using them on a regular basis going forward.",
    name: "James B.",
    location: "Jasper, AR",
    initials: "JB",
  },
  {
    quote:
      "Super responsive and professional. Got back to me quickly, showed up on time, and the results were outstanding. My yard looks like something out of a magazine. Great value for the quality of work.",
    name: "Carol L.",
    location: "Jasper, AR",
    initials: "CL",
  },
  {
    quote:
      "These guys are the real deal. Hard workers, knowledgeable, and they treat your property with respect. I've already recommended them to three of my neighbors and they're all customers now too!",
    name: "David P.",
    location: "Boxley Valley, AR",
    initials: "DP",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-cream py-[100px] px-[5%]">
      <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
        <div className="reveal">
          <div className="text-xs tracking-[4px] uppercase font-bold text-green-bright mb-3">
            Customer Reviews
          </div>
          <h2 className="font-[var(--font-heading)] text-[clamp(32px,5vw,52px)] font-bold leading-[1.05] tracking-[-0.5px]">
            What Jasper Homeowners Say
          </h2>
        </div>
        <div className="text-right reveal">
          <div className="text-[28px] text-gold tracking-[2px] leading-none mb-1">★★★★★</div>
          <div className="text-[13px] text-text-muted font-bold tracking-[1px]">
            5.0 · 50+ Google Reviews
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-8 border border-[rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(45,106,26,0.12)] hover:border-green-pale reveal"
          >
            <div className="text-base text-gold mb-4">★★★★★</div>
            <p className="text-[15px] text-text-mid leading-relaxed mb-6 italic">
              {`"${testimonial.quote}"`}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-green-bright flex items-center justify-center font-[var(--font-heading)] font-semibold text-white text-base">
                {testimonial.initials}
              </div>
              <div>
                <div className="font-bold text-sm text-text-dark">{testimonial.name}</div>
                <div className="text-xs text-text-muted">{testimonial.location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
