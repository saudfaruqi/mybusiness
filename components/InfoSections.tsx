"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Users, Timer } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "TELL US ABOUT YOUR BUSINESS",
    desc: "Answer a few quick questions about your needs. No long forms, no hassle — just the essentials so we can get to work.",
  },
  {
    number: "02",
    title: "WE COMPARE THE MARKET",
    desc: "We search across trusted UK suppliers to find the best options for you.",
  },
  {
    number: "03",
    title: "YOU GET THE BEST DEAL",
    desc: "We present your top options, ready to go. Simple, transparent, and built to save you time and money.",
  },
];

const reasons = [
  {
    title: "5-STAR REVIEWS. TRUSTED BY THOUSANDS",
    desc: "Businesses across the UK rely on us to find better deals. Proven results, backed by real experiences.",
    icon: Star,
  },
  {
    title: "ACCESS TO THOUSANDS OF SUPPLIERS",
    desc: "We compare a wide network to find the best prices available. More options, better deals, no compromise.",
    icon: Users,
  },
  {
    title: "QUICK, SIMPLE, HASSLE-FREE",
    desc: "Get what you need in minutes, not hours. No complexity, no stress — just results.",
    icon: Timer,
  },
];

export default function InfoSections() {
  const howTitleRef = useRef<HTMLHeadingElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const ctaSectionRef = useRef<HTMLElement>(null);
  const ctaTextRef = useRef<HTMLHeadingElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const whyTitleRef = useRef<HTMLHeadingElement>(null);
  const reasonsRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const finalTitleRef = useRef<HTMLHeadingElement>(null);
  const finalBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    // How it works — title
    const ctx1 = gsap.context(() => {
      gsap.fromTo(
        howTitleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: howTitleRef.current, start: "top 85%" },
        }
      );
    });

    // Steps — y on mobile, x on desktop
    const ctx2 = gsap.context(() => {
      if (!stepsRef.current) return;
      gsap.fromTo(
        stepsRef.current.children,
        {
          x: isMobile ? 0 : -40,
          y: isMobile ? 50 : 0,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: stepsRef.current, start: "top 80%" },
        }
      );
    });

    // CTA strip
    const ctx3 = gsap.context(() => {
      gsap.fromTo(
        ctaTextRef.current,
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: "back.out(1.5)",
          scrollTrigger: { trigger: ctaSectionRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        starsRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: { trigger: ctaSectionRef.current, start: "top 80%" },
        }
      );
    });

    // Why choose us — title
    const ctx4 = gsap.context(() => {
      gsap.fromTo(
        whyTitleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: whyTitleRef.current, start: "top 85%" },
        }
      );
    });

    // Reasons cards — always y, safe on mobile
    const ctx5 = gsap.context(() => {
      if (!reasonsRef.current) return;
      gsap.fromTo(
        reasonsRef.current.children,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: reasonsRef.current, start: "top 78%" },
        }
      );
    });

    // Final CTA
    const ctx6 = gsap.context(() => {
      gsap.fromTo(
        finalTitleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: finalRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        finalBtnRef.current,
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: finalRef.current, start: "top 80%" },
        }
      );
    });

    return () => {
      ctx1.revert();
      ctx2.revert();
      ctx3.revert();
      ctx4.revert();
      ctx5.revert();
      ctx6.revert();
    };
  }, []);

  return (
    <>
      {/* HOW IT WORKS */}
      <section className="bg-[#efefef] py-16 sm:py-20 max-w-[100%] mx-auto px-6 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-3 text-center">
              Process
            </p>
            <h2
              ref={howTitleRef}
              className="text-center text-4xl sm:text-5xl font-black uppercase tracking-tight"
            >
              HOW IT WORKS
            </h2>
          </div>

          <div
            ref={stepsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10"
          >
            {steps.map((step, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#F6F439] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <span className="block text-6xl sm:text-7xl font-black text-[#F6F439] leading-none mb-4 select-none">
                  {step.number}
                </span>
                <h4 className="font-black uppercase text-sm mb-3 tracking-tight text-black">
                  {step.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed uppercase">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section
        ref={ctaSectionRef}
        className="py-12 sm:py-14"
        style={{ borderTop: "4px solid #F6F439", borderBottom: "4px solid #F6F439" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2
            ref={ctaTextRef}
            className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-5 text-black"
          >
            JOIN 2000+ BUSINESSES{" "}
            <span className="text-black">GETTING BETTER DEALS</span>
          </h2>

          <div ref={starsRef} className="flex justify-center gap-1.5 text-[#F6F439]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} fill="currentColor" strokeWidth={1} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        className="bg-[#efefef] py-16 sm:py-20 max-w-[100%] mx-auto px-3 lg:px-6"
        style={{ borderBottom: "4px solid #F6F439" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-3 text-center">
              Why us
            </p>
            <h2
              ref={whyTitleRef}
              className="text-center text-4xl sm:text-5xl font-black uppercase tracking-tight"
            >
              WHY CHOOSE US
            </h2>
          </div>

          <div
            ref={reasonsRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10"
          >
            {reasons.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group bg-white rounded-2xl p-6 sm:p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-yellow-50 flex items-center justify-center transition-all duration-300 group-hover:bg-[#F6F439] ">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="font-black uppercase text-sm mb-4 tracking-tight text-black">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed uppercase">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section ref={finalRef} className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center">
          <h2
            ref={finalTitleRef}
            className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight mb-8 text-black"
          >
            START COMPARING NOW
          </h2>

          <button
            ref={finalBtnRef}
            className="group relative text-black bg-[#F6F439] font-black text-sm px-8 sm:px-10 py-4 rounded-full shadow-sm uppercase tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            <span className="relative z-10">
              Get Your Free Business Quote in 5 Minutes
            </span>
            <span className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
          </button>
        </div>
      </section>
    </>
  );
}