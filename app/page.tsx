"use client";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import HeroCarousel from "@/components/hero-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroCarousel />

      {/* Brand strip */}
      <div className="relative bg-white">
        <div className="bg-[#f6c648] text-[#00418d] py-4 px-8 inline-block transform skew-x-[-12deg] -ml-2 mt-0 shadow-sm">
          <div className="transform skew-x-[12deg]">
            <h2 className="text-lg sm:text-xl font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>
      </div>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
