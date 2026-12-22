import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left side images */}
          <div className="w-full lg:w-[34%] grid grid-cols-2 gap-4 items-end">
            <div className="transform -rotate-6 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={320}
                height={420}
                className="rounded-xl object-cover w-full h-[220px] sm:h-[280px] shadow-lg"
              />
            </div>
            <div className="transform rotate-3 hover:rotate-0 transition-transform duration-300 mt-8">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={320}
                height={420}
                className="rounded-xl object-cover w-full h-[220px] sm:h-[280px] shadow-lg"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="w-full lg:w-[32%] text-center py-2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed text-base">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side images */}
          <div className="w-full lg:w-[34%] grid grid-cols-2 gap-4 items-start">
            <div className="transform -rotate-3 hover:rotate-0 transition-transform duration-300 mt-8">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={320}
                height={420}
                className="rounded-xl object-cover w-full h-[220px] sm:h-[280px] shadow-lg"
              />
            </div>
            <div className="transform rotate-6 hover:rotate-0 transition-transform duration-300">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={320}
                height={420}
                className="rounded-xl object-cover w-full h-[220px] sm:h-[280px] shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
