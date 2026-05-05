"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    service: "",
    details: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! We'll be in touch shortly. Or call us directly at (870) 754-4654");
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-[#1a3a0a] via-[#2d6a1a] to-[#4a9e2a] py-[100px] px-[5%] text-center relative overflow-hidden"
    >
      <div className="absolute top-[-50%] left-[-10%] w-[60%] h-[200%] bg-[radial-gradient(ellipse,rgba(74,158,42,0.15)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-[1] max-w-[700px] mx-auto">
        <div className="text-xs tracking-[4px] uppercase font-bold text-green-pale mb-4">
          Ready to Get Started?
        </div>
        <h2 className="font-[var(--font-heading)] text-[clamp(32px,6vw,64px)] font-bold text-white mb-4 tracking-[-0.5px]">
          Get Your Free Estimate Today
        </h2>
        <p className="text-lg text-[rgba(255,255,255,0.7)] mb-12 max-w-[560px] mx-auto font-light leading-relaxed">
          No pressure, no obligation. {"We'll"} come take a look at your property and give you a clear, fair quote — completely free.
        </p>

        <div className="flex gap-4 justify-center flex-wrap mb-10">
          <Link
            href="tel:8707544654"
            className="inline-flex items-center gap-[10px] bg-white text-green-dark font-[var(--font-heading)] text-base font-bold px-9 py-[18px] rounded no-underline tracking-[1px] uppercase hover:bg-green-pale hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all"
          >
            <span role="img" aria-label="phone">📞</span> Call Now — (870) 754-4654
          </Link>
        </div>

        {/* Contact Form */}
        <div className="bg-[rgba(255,255,255,0.08)] backdrop-blur-[10px] border border-[rgba(255,255,255,0.15)] rounded-2xl p-10 text-left max-w-[560px] mx-auto">
          <div className="font-[var(--font-heading)] text-xl text-white font-semibold mb-6 text-center">
            Request a Free Quote
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-[rgba(255,255,255,0.6)] tracking-[1.5px] uppercase font-bold mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-md text-white text-[15px] outline-none focus:border-[rgba(74,158,42,0.7)] placeholder:text-[rgba(255,255,255,0.4)]"
                />
              </div>
              <div>
                <label className="block text-xs text-[rgba(255,255,255,0.6)] tracking-[1.5px] uppercase font-bold mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Smith"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-md text-white text-[15px] outline-none focus:border-[rgba(74,158,42,0.7)] placeholder:text-[rgba(255,255,255,0.4)]"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs text-[rgba(255,255,255,0.6)] tracking-[1.5px] uppercase font-bold mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="(870) 555-1234"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-md text-white text-[15px] outline-none focus:border-[rgba(74,158,42,0.7)] placeholder:text-[rgba(255,255,255,0.4)]"
              />
            </div>

            <div className="mb-4">
              <label className="block text-xs text-[rgba(255,255,255,0.6)] tracking-[1.5px] uppercase font-bold mb-2">
                Service Needed
              </label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 bg-[rgba(20,50,8,0.8)] border border-[rgba(255,255,255,0.2)] rounded-md text-white text-[15px] outline-none focus:border-[rgba(74,158,42,0.7)]"
              >
                <option value="">Select a service...</option>
                <option>Lawn Mowing & Maintenance</option>
                <option>Landscaping & Design</option>
                <option>Seasonal Cleanup</option>
                <option>Tree & Shrub Trimming</option>
                <option>Mulching & Bed Work</option>
                <option>Full Property Care</option>
                <option>Other / Not Sure</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-xs text-[rgba(255,255,255,0.6)] tracking-[1.5px] uppercase font-bold mb-2">
                Additional Details
              </label>
              <textarea
                placeholder="Tell us about your property or any specific needs..."
                rows={3}
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full px-4 py-3 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-md text-white text-[15px] outline-none focus:border-[rgba(74,158,42,0.7)] resize-y placeholder:text-[rgba(255,255,255,0.4)]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-green-bright border-none rounded-md text-white font-[var(--font-heading)] text-lg font-bold tracking-[1px] uppercase cursor-pointer hover:bg-green-light transition-colors"
            >
              Send My Free Quote Request →
            </button>

            <p className="text-center text-[13px] text-[rgba(255,255,255,0.4)] mt-4">
              We typically respond within 2 hours · No spam, ever
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
