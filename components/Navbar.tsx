"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      );
      gsap.fromTo(
        logoRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: "power2.out" }
      );
      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current.children,
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.07,
            delay: 0.4,
            ease: "power2.out",
          }
        );
      }
      gsap.fromTo(
        ctaRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, delay: 0.7, ease: "back.out(1.7)" }
      );
    });
    return () => ctx.revert();
  }, []);

  // Scroll listener — drives `scrolled` state, styles applied via className
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (menuOpen) {
      gsap.set(mobileMenuRef.current, { display: "block" });
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        mobileMenuRef.current.querySelectorAll("a"),
        { x: -16, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.06, delay: 0.05, duration: 0.25, ease: "power2.out" }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -8,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          if (mobileMenuRef.current) {
            gsap.set(mobileMenuRef.current, { display: "none" });
          }
        },
      });
    }
  }, [menuOpen]);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ENERGY", path: "/energy" },
  { name: "INSURANCE", path: "/insurance" },
  { name: "WASTE", path: "/waste" },
  { name: "FINANCE", path: "/finance" },
  { name: "ABOUT", path: "/about" },
];

  // Hamburger line color flips with scroll state
  const hamburgerColor = scrolled ? "bg-black" : "bg-white";

  return (
    <header
      ref={navRef}
      className="w-full sticky top-0 z-50 transition-colors duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.5)",
        color: scrolled ? "#000000" : "#000000",
        backdropFilter: scrolled ? "blur(12px)" : "blur(4px)",
        borderBottom: "2px solid #F6F439",
      }}
    >
      <div className="max-w-8xl mx-auto px-2 lg:px-8 lg:h-[85px] h-[70px] flex items-center justify-between">
        <a ref={logoRef} href="/" className="w-[200px] sm:w-[200px] lg:w-[260px] cursor-pointer shrink-0">
          <img src="/logo.png" alt="logo" className="w-full" />
        </a>

        {/* Desktop Nav */}
        <nav ref={linksRef} className="hidden lg:flex gap-6 xl:gap-10 text-xs tracking-widest font-bold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="relative group hover:text-[#F6F439] transition-colors duration-200"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#F6F439] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            ref={ctaRef}
            className="bg-[#F6F439] text-black px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            Call us
          </button>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 origin-center transition-all duration-300 ${hamburgerColor} ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${hamburgerColor} ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 origin-center transition-all duration-300 ${hamburgerColor} ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className="lg:hidden absolute left-0 right-0 top-full z-40"
        style={{
          display: "none",
          backgroundColor: scrolled ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.97)",
          backdropFilter: "blur(12px)",
          borderBottom: "2px solid #F6F439",
        }}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-black tracking-[0.2em] transition-colors duration-200 uppercase hover:text-[#F6F439] ${
                scrolled ? "text-black" : "text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}