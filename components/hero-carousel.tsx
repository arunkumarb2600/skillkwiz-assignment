"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "The World's Largest Skill Assessment Library",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Skill assessment background",
  },
  {
    title: "Quiz Excellence",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Quiz excellence background",
  },
  {
    title: "Learning Journey",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Learning journey background",
  },
  {
    title: "Hiring Simplified",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Hiring simplified background",
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const goTo = (index: number) => setActive((index + slides.length) % slides.length);

  return (
    <section className="relative w-full bg-[#0a1f44] pt-24 md:pt-28">
      <div className="relative h-[62vh] min-h-[420px] max-h-[760px] w-full overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === active ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={index !== active}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041533]/75 via-[#041533]/45 to-[#041533]/20" />
            <div className="absolute inset-0 bg-black/10" />

            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10 lg:px-16">
              <div className="max-w-2xl text-white">
                <p className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-medium tracking-wide backdrop-blur-sm border border-white/20">
                  SkillKwiz
                </p>
                <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl drop-shadow-md">
                  {slide.title}
                </h1>
                <p className="mt-5 max-w-xl text-base sm:text-lg text-white/90 leading-relaxed">
                  Discover smarter assessments and verified skills with a secure, seamless experience.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-8 py-3 text-base font-semibold text-white shadow-lg hover:bg-[#e03452] transition-colors"
                  >
                    Get Started
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/10 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2.5 text-white backdrop-blur-sm hover:bg-black/45 transition-colors sm:left-6"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2.5 text-white backdrop-blur-sm hover:bg-black/45 transition-colors sm:right-6"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-3 rounded-full transition-all ${
                index === active ? "w-8 bg-white" : "w-3 bg-white/55 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
