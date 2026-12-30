import Image from "next/image";

const leftImages = [
  {
    src: "/images/homepage/skills_1.png",
    alt: "Software professional taking an authenticated skill assessment",
    delayClass: "animate-float-gentle",
  },
  {
    src: "/images/homepage/skills_2.png",
    alt: "Candidate viewing structured digital assessment interfaces",
    delayClass: "animate-float-gentle-delay",
  },
];

const rightImages = [
  {
    src: "/images/homepage/skills_3.png",
    alt: "Focused professional completing a practical skill evaluation",
    delayClass: "animate-float-gentle-delay",
  },
  {
    src: "/images/homepage/skills_4.png",
    alt: "Specialist reviewing skill benchmark charts at a workstation",
    delayClass: "animate-float-gentle",
  },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left images — kept upright without double rotation so pre-angled PNGs render clearly */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            {leftImages.map((img) => (
              <div
                key={img.src}
                className={`${img.delayClass} group transition-transform duration-300 hover:scale-[1.03]`}
              >
                <div className="relative w-full aspect-[2/3] overflow-hidden rounded-xl">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 18vw"
                    loading="lazy"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Center content */}
          <div className="lg:col-span-4 text-center px-2">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#f73e5d] bg-[#f73e5d]/10 px-3 py-1 rounded-full mb-3">
              Verified Evaluations
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-md mx-auto">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right images */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-center">
            {rightImages.map((img) => (
              <div
                key={img.src}
                className={`${img.delayClass} group transition-transform duration-300 hover:scale-[1.03]`}
              >
                <div className="relative w-full aspect-[2/3] overflow-hidden rounded-xl">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 18vw"
                    loading="lazy"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
