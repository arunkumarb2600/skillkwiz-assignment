import Link from "next/link";

export default function WhyChooseSection() {
  return (
    <section className="py-14 md:py-16 text-white relative overflow-hidden bg-[#003b8e]">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-70"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#003b8e]/55" />
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-3xl opacity-25"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-10 text-sm md:text-base text-white/90 leading-relaxed">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br className="hidden sm:block" />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {/* Skill Library Card */}
          <div className="bg-white rounded-xl p-6 text-black shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/books.gif"
                  alt="Skill library animation"
                  className="w-20 h-20 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Skill Library
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Access our extensive library of skill assessments covering
              technical, professional, and soft skills for comprehensive
              candidate evaluation.
            </p>
          </div>

          {/* Secure Testing Card */}
          <div className="bg-white rounded-xl p-6 text-black shadow-xl hover:-translate-y-1 transition-transform duration-300 md:scale-[1.02]">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/guard.gif"
                  alt="Secure testing animation"
                  className="w-20 h-20 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Secure Testing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our testing is done in secure content-aware environments.
              Candidates are authenticated through multiple identification
              layers including biometric verification such as facial
              recognition, security numbers, which are then periodically
              validated throughout the test.
            </p>
          </div>

          {/* Flexible Pricing Card */}
          <div className="bg-white rounded-xl p-6 text-black shadow-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src="/images/homepage/dollar.gif"
                  alt="Flexible pricing animation"
                  className="w-20 h-20 object-contain"
                />
              </div>
            </div>
            <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
              Flexible Pricing
            </h3>
            <p className="text-gray-700 text-center text-sm leading-relaxed">
              Our pricing model is designed to scale with your needs. Pay only
              for what you use with our credit-based system. Larger
              organizations can benefit from our Enterprise plan with unlimited
              testing and custom features.
            </p>
          </div>
        </div>

        <div className="text-center mt-10 md:mt-12 relative z-20">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm md:text-base text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#f2c61f] transition-colors shadow"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
