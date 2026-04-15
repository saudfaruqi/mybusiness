"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        overlayRef.current,
        { opacity: 0.9 },
        { opacity: 1, duration: 1.2 }
      )
        .fromTo(
          badgeRef.current,
          { y: 20, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5 },
          "-=0.6"
        )
        .fromTo(
          headingRef.current,
          { y: 60, opacity: 0, clipPath: "inset(100% 0 0 0)" },
          { y: 0, opacity: 1, clipPath: "inset(0% 0 0 0)", duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          subRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          btnRef.current,
          { y: 20, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
          },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full min-h-[92vh] flex items-center px-4 sm:px-10 overflow-hidden">
      {/* Background Image */}
      <img
        src="/hero.jpg"
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Mobile / Tablet Overlay Only */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/55 to-black/35 lg:hidden"
      />

      {/* Animated yellow accent bar */}
      <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#F6F439] z-20" />

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0">
        <h1
          ref={headingRef}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white lg:text-black leading-[0.95] mb-5 tracking-tighter"
        >
          WE CUT THROUGH THE <br />
          NOISE
        </h1>

        <p
          ref={subRef}
          className="text-sm sm:text-base font-bold mb-8 text-white lg:text-black max-w-sm uppercase tracking-wide leading-relaxed"
        >
          We bring you the cheapest prices for your business
        </p>

        <button
          ref={btnRef}
          className="group relative bg-[#F6F439] text-black px-6 sm:px-8 py-3 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
        >
          <span className="relative z-10">Get Your Free Quote</span>

          <span className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />

          <span className="absolute inset-0 flex items-center justify-center text-[#F6F439] font-black text-xs sm:text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            Get Your Free Quote
          </span>
        </button>
      </div>
    </section>
  );
}