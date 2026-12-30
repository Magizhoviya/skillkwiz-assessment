"use client";

import Link from "next/link";
import Image from "next/image";
import { Download } from "lucide-react";
import { triggerFileDownload } from "@/lib/download";

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Us Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
              <Image
                src="/images/logo.png"
                alt="skillKwiz emblem"
                width={34}
                height={33}
                className="w-8 h-8 object-contain"
              />
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">skill</span>
                <span className="text-[#f6c648]">Kwiz</span>
              </span>
            </Link>
            <p className="text-sm text-white/90 leading-relaxed mb-3 max-w-sm">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    "/samples/SkillKwiz_Contact_Sales_Sheet_Sample.pdf",
                    "SkillKwiz_Contact_Sales_Sheet_Sample.pdf"
                  )
                }
                className="inline-flex items-center gap-1 text-[#c3dfff] hover:text-white underline underline-offset-2"
              >
                <Download className="w-3.5 h-3.5" />
                Contact
              </button>
              <span className="text-white/40">|</span>
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    "/samples/SkillKwiz_Contact_Sales_Sheet_Sample.pdf",
                    "SkillKwiz_Sales_Sheet_Sample.pdf"
                  )
                }
                className="inline-flex items-center gap-1 text-[#c3dfff] hover:text-white underline underline-offset-2"
              >
                <Download className="w-3.5 h-3.5" />
                Sales
              </button>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-[#f6c648]">
              Quick Links
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link href="/" className="text-white/90 hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/90 hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/90 hover:text-white hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/90 hover:text-white hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-white/90 hover:text-white hover:underline">
                  Sign Up
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(
                      "/samples/SkillKwiz_Resources_Brochure_Sample.pdf",
                      "SkillKwiz_Resources_Brochure_Sample.pdf"
                    )
                  }
                  className="inline-flex items-center gap-1 text-[#c3dfff] hover:text-white hover:underline"
                >
                  Resources (Sample PDF)
                  <Download className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    triggerFileDownload(
                      "/samples/SkillKwiz_Investor_Overview_Sample.pdf",
                      "SkillKwiz_Investor_Overview_Sample.pdf"
                    )
                  }
                  className="inline-flex items-center gap-1 text-[#c3dfff] hover:text-white hover:underline"
                >
                  Investors (Sample PDF)
                  <Download className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-[#f6c648]">
              Contact Info
            </h3>
            <div className="space-y-2 text-sm text-white/90">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="text-[#c3dfff] hover:text-white underline underline-offset-2"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="text-[#c3dfff] hover:text-white underline underline-offset-2"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/15 bg-[#042578]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs sm:text-sm text-center text-white/85">
          Copyright © {new Date().getFullYear()} SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
