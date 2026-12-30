import Image from "next/image";
import Link from "next/link";
import VideoPlayer from "@/components/video-player";

const pillars = [
  {
    title: "OUR VISION",
    gif: "/images/aboutpage/eye.gif",
    alt: "Animated eye icon representing SkillKwiz vision",
    text: "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    gif: "/images/aboutpage/mission.gif",
    alt: "Animated target icon representing SkillKwiz mission",
    text: "To deliver secure, accurate, and accessible skill evaluations that help employers verify real capabilities and help candidates showcase their strengths.",
  },
  {
    title: "OUR PURPOSE",
    gif: "/images/aboutpage/purpose.gif",
    alt: "Animated emblem representing SkillKwiz purpose",
    text: "To create lasting stakeholder value through knowledge, integrity, trust, respect, and security—making hiring simpler and fairer for everyone.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#042578] text-white overflow-hidden">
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
          className="absolute inset-0 bg-gradient-to-r from-[#042578]/90 via-[#00418d]/80 to-[#042578]/85 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed mb-6">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-2.5 rounded-full font-semibold hover:bg-[#e12d4b] transition-colors shadow-md"
            >
              Sign Up
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center border border-white/50 text-white px-7 py-2.5 rounded-full font-medium hover:bg-white/10 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Vision / Mission / Purpose Cards */}
      <section className="w-full bg-[#f4f8ff] py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-2xl shadow-md flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-[#eef5ff] flex items-center justify-center mb-4 overflow-hidden shrink-0">
                <Image
                  src={pillar.gif}
                  alt={pillar.alt}
                  width={96}
                  height={96}
                  unoptimized
                  loading="lazy"
                  className="w-20 h-20 object-contain"
                />
              </div>
              <h2 className="text-[#00418d] font-bold text-lg mb-2 group-hover:text-[#f6c648] transition-colors">
                {pillar.title}
              </h2>
              <p className="text-sm text-gray-700 group-hover:text-white/95 transition-colors leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-4">
                Who We Are
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them with
                clarity, integrity, and security.
              </p>
              <blockquote className="border-l-4 border-[#f6c648] pl-4 italic text-sm sm:text-base text-gray-700 mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value.&rdquo;
              </blockquote>
              <p className="text-sm font-semibold text-[#00418d]">
                — Venugopal B A
                <span className="block font-normal text-gray-600">
                  CEO, SkillKwiz
                </span>
              </p>
            </div>

            <div className="md:col-span-6 flex justify-center items-center gap-3 sm:gap-4">
              <div className="animate-float-gentle-delay w-1/3 max-w-[140px]">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="Team collaboration at SkillKwiz"
                  width={171}
                  height={463}
                  loading="lazy"
                  className="rounded-xl w-full h-auto object-contain shadow-sm"
                />
              </div>
              <div className="animate-float-gentle w-1/3 max-w-[155px]">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="Hands joined symbolizing trust and integrity"
                  width={179}
                  height={527}
                  loading="lazy"
                  className="rounded-xl w-full h-auto object-contain shadow-md"
                />
              </div>
              <div className="animate-float-gentle-delay w-1/3 max-w-[140px]">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="Colleagues collaborating around a shared goal"
                  width={179}
                  height={469}
                  loading="lazy"
                  className="rounded-xl w-full h-auto object-contain shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-[#f4f8ff] py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-full max-w-[280px] rounded-xl overflow-hidden shadow-lg bg-[#f73e5d]">
                <div className="p-3">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={453}
                    height={399}
                    loading="lazy"
                    className="w-full h-auto rounded-lg object-cover bg-white"
                  />
                </div>
                <div className="text-white text-center pb-3 font-bold text-lg">
                  Venugopal B A — CEO
                </div>
              </div>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-2xl font-bold text-[#00418d] mb-3">
                Leadership
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Video Section */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
              Inside SkillKwiz
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Watch how SkillKwiz simplifies hiring through authenticated skill
              assessments.
            </p>
          </div>
          <VideoPlayer
            src="/images/aboutpage/about_video.mp4"
            title="SkillKwiz Skill Assessments Overview"
            thumbnailTimeSec={6.2}
          />
        </div>
      </section>
    </>
  );
}
