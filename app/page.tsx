"use client";

import { useEffect, useState } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import PhotoStrip from "@/components/photo-strip";
import TrustBar from "@/components/trust-bar";
import Services from "@/components/services";
import WhyUs from "@/components/why-us";
import Process from "@/components/process";
import Testimonials from "@/components/testimonials";
import Gallery from "@/components/gallery";
import ServiceArea from "@/components/service-area";
import ContactCTA from "@/components/contact-cta";
import Footer from "@/components/footer";
import StickyBar from "@/components/sticky-bar";

export default function Home() {
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStickyVisible(true);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => {
      reveals.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <StickyBar visible={stickyVisible} onDismiss={() => setStickyVisible(false)} />
      <Navigation />
      <Hero />
      <PhotoStrip />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <Testimonials />
      <Gallery />
      <ServiceArea />
      <ContactCTA />
      <Footer />
    </>
  );
}
