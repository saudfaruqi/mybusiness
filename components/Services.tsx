"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Shield, Recycle, Wallet, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Energy",
    desc: "Reduce your business energy bills without the hassle.",
    icon: Zap,
    color: "from-yellow-50 to-yellow-100",
  },
  {
    title: "Insurance",
    desc: "Find better cover for less, tailored to your business.",
    icon: Shield,
    color: "from-gray-50 to-gray-100",
  },
  {
    title: "Waste",
    desc: "Cut costs on waste collection with smarter contracts.",
    icon: Recycle,
    color: "from-yellow-50 to-yellow-100",
  },
  {
    title: "Finance",
    desc: "Access funding options that actually work for you.",
    icon: Wallet,
    color: "from-gray-50 to-gray-100",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const ctx = gsap.context(() => {
      // Title animation — x on desktop, y on mobile
      gsap.fromTo(
        titleRef.current,
        { x: isMobile ? 0 : -40, y: isMobile ? 30 : 0, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
          },
        }
      );

      // Cards stagger — always y, safe on all devices
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-4 sm:px-6 lg:px-8 py-12 lg:py-20 bg-[#efefef]"
    >
      <div className="max-w-6xl mx-auto">
        <p
          ref={titleRef}
          className="text-xs text-center font-black uppercase tracking-[0.3em] text-gray-500 mb-6 sm:mb-8"
        >
          Our Services
        </p>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="group bg-white lg:p-6 p-4 rounded-2xl shadow-sm border-b-4 border-[#F6F439] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-yellow-50 text-black transition-all duration-300 group-hover:bg-[#F6F439] ">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h3 className="font-black text-base sm:text-lg text-black leading-tight">
                    {s.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-500 mb-5 leading-relaxed">
                  {s.desc}
                </p>

                <button className="text-sm font-black flex items-center gap-2 text-black group-hover:text-yellow-500 transition-colors duration-200 uppercase tracking-wide">
                  Compare Now
                  <ArrowRight
                    size={15}
                    className="transition-all duration-300 group-hover:translate-x-1.5"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}