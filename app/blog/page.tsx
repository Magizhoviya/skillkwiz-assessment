"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { triggerFileDownload } from "@/lib/download";

interface BlogPost {
  img: string;
  title: string;
  subtitle: string;
  sampleUrl: string;
  sampleFilename: string;
}

const featuredPosts: BlogPost[] = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2025",
    sampleUrl: "/samples/SkillKwiz_Upskilling_Guide_Sample.pdf",
    sampleFilename: "SkillKwiz_Upskilling_Guide_Sample.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
    sampleUrl: "/samples/SkillKwiz_Gamification_Brief_Sample.pdf",
    sampleFilename: "SkillKwiz_Gamification_Brief_Sample.pdf",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
    sampleUrl: "/samples/SkillKwiz_Skills_Checklist_Sample.pdf",
    sampleFilename: "SkillKwiz_Skills_Checklist_Sample.pdf",
  },
];

const knowledgeArticles = [
  {
    img: "/images/blogpage/6.png",
    alt: "Online learning",
    tag: "Trends to Watch in 2025",
    title: "The Future of Online Learning",
    sampleUrl: "/samples/SkillKwiz_Upskilling_Guide_Sample.pdf",
    sampleFilename: "SkillKwiz_Online_Learning_Sample.pdf",
  },
  {
    img: "/images/blogpage/7.png",
    alt: "Career skills",
    tag: "Trends to Watch in 2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
    sampleUrl: "/samples/SkillKwiz_Skills_Checklist_Sample.pdf",
    sampleFilename: "SkillKwiz_Career_Skills_Sample.pdf",
  },
  {
    img: "/images/blogpage/8.png",
    alt: "Gamification",
    tag: "Trends to Watch in 2025",
    title: "How Gamification Enhances Learning & Engagement",
    sampleUrl: "/samples/SkillKwiz_Gamification_Brief_Sample.pdf",
    sampleFilename: "SkillKwiz_Gamification_Engagement_Sample.pdf",
  },
  {
    img: "/images/blogpage/1.png",
    alt: "Continuous upskilling",
    tag: "Trends to Watch in 2025",
    title: "Building a Culture of Continuous Upskilling",
    sampleUrl: "/samples/SkillKwiz_Upskilling_Guide_Sample.pdf",
    sampleFilename: "SkillKwiz_Continuous_Upskilling_Sample.pdf",
  },
  {
    img: "/images/blogpage/4.png",
    alt: "Microlearning",
    tag: "Trends to Watch in 2025",
    title: "The Power of Microlearning",
    sampleUrl: "/samples/SkillKwiz_Gamification_Brief_Sample.pdf",
    sampleFilename: "SkillKwiz_Microlearning_Sample.pdf",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Learning revolution",
    tag: "Trends to Watch in 2025",
    title: "Revolutionizing the Way We Learn",
    sampleUrl: "/samples/SkillKwiz_Resources_Brochure_Sample.pdf",
    sampleFilename: "SkillKwiz_Learning_Revolution_Sample.pdf",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const indicatorClasses = (index: number) =>
    `h-1.5 rounded-full transition-all duration-300 ${
      hoveredIndex === index ? "w-28 sm:w-40 bg-[#00418d]" : "w-14 sm:w-20 bg-[#c3dfff]"
    }`;

  return (
    <section className="w-full bg-white py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro + Featured Posts */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-center text-[#00418d] mb-2">
            Mastering Knowledge &amp; Growth
          </h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-5 text-sm sm:text-base">
            In a world of constant change, continuous learning is the key to
            success. Click any blue resource link below to download a sample
            guide (PDF).
          </p>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mb-7">
            {featuredPosts.map((_, index) => (
              <div key={index} className={indicatorClasses(index)} />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post, index) => (
              <article
                key={post.title}
                className="flex flex-col rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h2 className="text-lg font-bold text-[#272727] mb-2">
                    {post.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      triggerFileDownload(post.sampleUrl, post.sampleFilename)
                    }
                    className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#00418d] font-semibold hover:underline text-left"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>{post.subtitle} (Sample PDF)</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <article className="flex flex-col rounded-xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="relative h-52 w-full">
              <Image
                src="/images/blogpage/4.png"
                alt="Top tech skills for high-paying roles"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-bold text-[#272727] mb-1.5">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h2>
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    "/samples/SkillKwiz_Skills_Checklist_Sample.pdf",
                    "SkillKwiz_Top_Tech_Skills_Sample.pdf"
                  )
                }
                className="inline-flex items-center gap-1.5 text-sm text-[#00418d] font-semibold hover:underline"
              >
                <Download className="w-4 h-4" />
                Why Tech Skills Are Essential in 2025 (Sample PDF)
              </button>
            </div>
          </article>

          <article className="flex flex-col rounded-xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="relative h-52 w-full">
              <Image
                src="/images/blogpage/5.png"
                alt="Staying motivated while learning new skills"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-bold text-[#272727] mb-1.5">
                How to Stay Motivated While Learning New Skills
              </h2>
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    "/samples/SkillKwiz_Gamification_Brief_Sample.pdf",
                    "SkillKwiz_Learning_Motivation_Sample.pdf"
                  )
                }
                className="inline-flex items-center gap-1.5 text-sm text-[#00418d] font-semibold hover:underline"
              >
                <Download className="w-4 h-4" />
                Why Motivation Is Key to Skill Development (Sample PDF)
              </button>
            </div>
          </article>
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
            Knowledge Articles
          </h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-3xl mb-6">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen
            your skills, and download sample briefs from the links below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {knowledgeArticles.map((article) => (
              <div
                key={article.title}
                className="flex gap-4 p-3 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow items-center"
              >
                <div className="w-20 h-20 relative flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={article.img}
                    alt={article.alt}
                    fill
                    sizes="80px"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 mb-0.5">{article.tag}</p>
                  <h3 className="text-base font-bold text-[#272727] leading-snug mb-1">
                    {article.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      triggerFileDownload(
                        article.sampleUrl,
                        article.sampleFilename
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#00418d] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Sample PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
