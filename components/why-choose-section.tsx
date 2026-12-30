import Link from "next/link";

const features = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    gifAlt: "Animated books representing SkillKwiz Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "md:-rotate-2 md:hover:rotate-0",
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    gifAlt: "Animated shield representing secure proctored testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and periodic validation throughout the test.",
    tiltClass: "md:scale-[1.03] z-20",
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    gifAlt: "Animated coin icon representing flexible credit-based pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    tiltClass: "md:rotate-2 md:hover:rotate-0",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden bg-[#042578]">
      {/* Background visual layers */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          loading="lazy"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 flex justify-center items-center opacity-20">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            loading="lazy"
            className="w-72 sm:w-96 md:w-[480px] h-auto object-contain"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#042578]/70 via-[#00418d]/60 to-[#042578]/85" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            Why Choose{" "}
            <span className="text-white">
              skill<span className="text-[#f6c648]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-white/90 leading-relaxed">
            Discover our unique value propositions designed to enhance your
            recruitment strategy. Experience the difference SkillKwiz can make
            in your organization.
          </p>
        </div>

        {/* Responsive 3-card animated layout — no absolute clipping or mobile overlap */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-10">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`bg-white rounded-2xl p-6 text-[#272727] shadow-xl flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${feature.tiltClass}`}
            >
              <div className="w-20 h-20 bg-[#eef5ff] border border-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden mb-4 shrink-0">
                <img
                  src={feature.gif}
                  alt={feature.gifAlt}
                  loading="lazy"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-2.5">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-2">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-5 text-sm sm:text-base text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f6c648] text-[#042578] px-8 py-2.5 rounded-full font-bold hover:bg-[#fbd46b] transition-colors shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
