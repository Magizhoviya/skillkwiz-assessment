"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  badge: string;
  headline: string;
  subheadline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

const SLIDES: HeroSlide[] = [
  {
    badge: "SkillKwiz – Verified Skills, Simplified Hiring",
    headline: "Assessments in Secure Centers",
    subheadline: "Trusted, Proctored Skill Evaluation",
    description:
      "Our testing is done in secure, content-aware environments with multi-layer candidate authentication—giving employers accurate insights without lengthy technical interviews.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates completing assessments in a secure testing center",
    ctaLabel: "Get Started",
    ctaHref: "/services",
  },
  {
    badge: "Identity Authentication",
    headline: "Authenticate Skills, Simplify Hiring",
    subheadline: "Multi-Layer Candidate Verification",
    description:
      "Candidates are authenticated with government-approved identification and periodic validation throughout the assessment to ensure reliable, verified reports.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Government-approved identification used for candidate authentication",
    ctaLabel: "Explore Services",
    ctaHref: "/services",
  },
  {
    badge: "Extensive Coverage",
    headline: "Comprehensive Skill Library",
    subheadline: "Technical, Professional & Soft Skills",
    description:
      "Choose from an extensive library of skill assessments designed to evaluate real-world capability across roles, technologies, and job families.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Certified skill library illustration with tested badge and books",
    ctaLabel: "Learn More",
    ctaHref: "/about",
  },
  {
    badge: "Elevate Your Business",
    headline: "Hire with Verified Confidence",
    subheadline: "Data-Driven Talent Selection",
    description:
      "Skill assessments done with the utmost knowledge, integrity, trust, respect, and security—so you can select the right talent based on data, not guesswork.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting the right verified candidate from a talent pool",
    ctaLabel: "Sign Up",
    ctaHref: "/signup",
  },
];

export default function HeroBannerCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide((index + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion.current) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="SkillKwiz featured banners"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#042578] text-white overflow-hidden focus-visible:outline-[#f6c648]"
    >
      {/* Subtle animated plexus background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#042578]/95 via-[#00418d]/85 to-[#042578]/75 pointer-events-none"
        aria-hidden="true"
      />

      {/* Slide track */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 lg:py-14">
        <div className="relative min-h-[460px] sm:min-h-[430px] md:min-h-[380px] lg:min-h-[400px]">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.headline}
                aria-hidden={!isActive}
                className={`transition-all duration-500 ease-in-out ${
                  isActive
                    ? "opacity-100 translate-x-0 relative z-10"
                    : "opacity-0 translate-x-6 pointer-events-none absolute inset-0 z-0"
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Text column */}
                  <div className="md:col-span-6 lg:col-span-6 text-center md:text-left">
                    <span className="inline-block bg-[#f6c648] text-[#042578] text-xs sm:text-sm font-bold px-3.5 py-1 rounded-full mb-3.5">
                      {slide.badge}
                    </span>
                    <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-white mb-2.5">
                      {slide.headline}
                    </h1>
                    <p className="text-base sm:text-lg font-semibold text-[#c3dfff] mb-3">
                      {slide.subheadline}
                    </p>
                    <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto md:mx-0 mb-6 leading-relaxed">
                      {slide.description}
                    </p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <Link
                        href={slide.ctaHref}
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-7 py-2.5 rounded-full text-sm sm:text-base font-semibold hover:bg-[#e12d4b] transition-colors shadow-md"
                      >
                        {slide.ctaLabel}
                      </Link>
                      <Link
                        href="/about"
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex items-center justify-center border border-white/50 text-white px-6 py-2.5 rounded-full text-sm sm:text-base font-medium hover:bg-white/10 transition-colors"
                      >
                        About SkillKwiz
                      </Link>
                    </div>
                  </div>

                  {/* Image column - crisp white card preserves white-bg carousel assets cleanly */}
                  <div className="md:col-span-6 lg:col-span-6">
                    <div className="bg-white rounded-2xl shadow-2xl p-3 sm:p-4 border border-white/20">
                      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-white flex items-center justify-center">
                        <Image
                          src={slide.image}
                          alt={slide.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-contain p-1"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls row */}
        <div className="mt-6 flex items-center justify-between gap-4">
          {/* Slide indicators */}
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Choose banner slide"
          >
            {SLIDES.map((slide, index) => (
              <button
                key={slide.headline}
                type="button"
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`Slide ${index + 1}: ${slide.headline}`}
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-[#f6c648]"
                    : "w-2.5 bg-white/45 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm text-white/80 mr-1 tabular-nums">
              {currentSlide + 1} / {SLIDES.length}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous banner slide"
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner slide"
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
