import HeroBannerCarousel from "@/components/hero-banner-carousel";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";
import VideoPlayer from "@/components/video-player";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 4-Slide Hero Banner Carousel positioned cleanly below the header */}
      <HeroBannerCarousel />

      {/* Brand Tagline Strip */}
      <div className="bg-[#f6c648] text-[#042578] border-b border-[#e5b537]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-center">
          <p className="text-sm sm:text-base md:text-lg font-bold tracking-wide">
            SkillKwiz – Verified Skills, Simplified Hiring
          </p>
        </div>
      </div>

      {/* Animated Skills Showcase */}
      <AuthenticateSkillsSection />

      {/* Why Choose SkillKwiz Animated Cards */}
      <WhyChooseSection />

      {/* Real Video Overview Section */}
      <section className="py-10 md:py-14 bg-[#f4f8ff]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
              See How SkillKwiz Works
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Watch our overview video to learn how SkillKwiz evaluates and
              verifies candidate skills inside secure testing environments.
            </p>
          </div>
          <VideoPlayer
            src="/images/aboutpage/about_video.mp4"
            title="Watch SkillKwiz Skill Assessments Overview"
            thumbnailTimeSec={6.2}
          />
        </div>
      </section>

      {/* Client Testimonials Carousel */}
      <TestimonialsSection />

      {/* Skill Assessment Light Image + Sign In / Sign Up */}
      <LoginSection />
    </div>
  );
}
