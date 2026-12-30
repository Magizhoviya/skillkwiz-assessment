"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

// Matched avatars to existing portrait assets (5.png: man, 6.png: woman, 7.png: man with glasses)
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/6.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/5.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/7.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/6.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useRef<boolean>(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion.current) return;
    const timer = setInterval(goToNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  const total = testimonials.length;
  const prevTestimonial = testimonials[(activeIndex - 1 + total) % total];
  const currentTestimonial = testimonials[activeIndex];
  const nextTestimonial = testimonials[(activeIndex + 1) % total];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  return (
    <section
      aria-label="Client testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(diff) > 45) {
          if (diff < 0) goToNext();
          else goToPrev();
        }
        touchStartX.current = null;
      }}
      className="py-10 md:py-14 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
            What Our Clients Say
          </h2>
          <p className="text-xs text-gray-500">
            Sample testimonials carried over from the existing project template.
          </p>
        </div>

        <div className="relative flex items-center gap-4">
          <button
            type="button"
            onClick={goToPrev}
            className="hidden sm:flex shrink-0 bg-white border border-gray-200 rounded-full p-2.5 shadow-md hover:bg-gray-50 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-[#00418d]" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center flex-1">
            {/* Previous card (desktop) */}
            <div className="hidden md:flex md:col-span-3 flex-col items-center text-center bg-[#00418d]/85 text-white rounded-xl p-4 shadow-md opacity-80 transition-all duration-300">
              <div className="w-12 h-12 rounded-full overflow-hidden mb-2 border-2 border-white">
                <Image
                  src={prevTestimonial.image}
                  alt={prevTestimonial.name}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-sm">{prevTestimonial.name}</h3>
              <p className="text-xs text-white/80 mb-2">
                {prevTestimonial.title}
              </p>
              <p className="text-xs text-white/90 line-clamp-3">
                &ldquo;{prevTestimonial.quote}&rdquo;
              </p>
            </div>

            {/* Active card */}
            <div className="md:col-span-6 flex flex-col items-center text-center bg-[#00418d] text-white rounded-2xl p-6 sm:p-7 shadow-xl transition-all duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden mb-3 border-2 border-[#f6c648]">
                <Image
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  width={80}
                  height={80}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-lg">{currentTestimonial.name}</h3>
              <p className="text-sm text-[#c3dfff] mb-2">
                {currentTestimonial.title}
              </p>
              <div className="flex gap-0.5 mb-3" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#f6c648] text-[#f6c648]"
                  />
                ))}
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-white/95">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </p>
            </div>

            {/* Next card (desktop) */}
            <div className="hidden md:flex md:col-span-3 flex-col items-center text-center bg-[#00418d]/85 text-white rounded-xl p-4 shadow-md opacity-80 transition-all duration-300">
              <div className="w-12 h-12 rounded-full overflow-hidden mb-2 border-2 border-white">
                <Image
                  src={nextTestimonial.image}
                  alt={nextTestimonial.name}
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-sm">{nextTestimonial.name}</h3>
              <p className="text-xs text-white/80 mb-2">
                {nextTestimonial.title}
              </p>
              <p className="text-xs text-white/90 line-clamp-3">
                &ldquo;{nextTestimonial.quote}&rdquo;
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={goToNext}
            className="hidden sm:flex shrink-0 bg-white border border-gray-200 rounded-full p-2.5 shadow-md hover:bg-gray-50 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-[#00418d]" />
          </button>
        </div>

        {/* Pagination dots + mobile controls */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={goToPrev}
            className="sm:hidden p-1.5 rounded-full border border-gray-200 text-[#00418d]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-7 bg-[#00418d]"
                    : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-pressed={index === activeIndex}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goToNext}
            className="sm:hidden p-1.5 rounded-full border border-gray-200 text-[#00418d]"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
