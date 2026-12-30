"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Play, X } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";
import VideoPlayer from "@/components/video-player";

export default function LoginSection() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({
    title: "Thank You!",
    message: "",
    note: "",
  });
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    if (!videoModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVideoModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [videoModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    setModalContent({
      title: "Thank You for Signing In!",
      message: `Your demo sign-in request for ${trimmedEmail} has been received.`,
      note: "Demo notice: This front-end assessment does not connect to a live authentication backend.",
    });
    setModalOpen(true);
    setPassword("");
  };

  const handleForgotPassword = () => {
    setModalContent({
      title: "Password Reset",
      message:
        "Password reset emails are not sent in this front-end demo. Please contact info@skillkwiz.com for assistance on the live platform.",
      note: "No real email was dispatched.",
    });
    setModalOpen(true);
  };

  return (
    <section className="py-12 md:py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left side - New light-themed Skill Assessment image (replaces old collage graphic) */}
          <div className="p-6 sm:p-8 bg-gradient-to-br from-[#f8fbff] to-[#eef6ff] flex flex-col items-center justify-center text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#00418d] mb-2">
              Verified Skill Assessment Platform
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mb-4 max-w-sm">
              Structured evaluations, verified reports, and streamlined talent
              insights in one modern workspace.
            </p>
            <div className="relative w-full aspect-[4/3] max-w-sm rounded-xl overflow-hidden shadow-sm border border-[#d6e6fa] bg-white">
              <Image
                src="/images/homepage/skill-assessment-light.jpg"
                alt="Light-themed illustration of a modern skill assessment dashboard and verified shield"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#00418d] text-white text-sm font-semibold hover:bg-[#042578] transition-colors shadow-sm"
            >
              <Play className="w-4 h-4 fill-white" />
              Watch Overview Video
            </button>
          </div>

          {/* Right side - Sign In Form */}
          <div className="bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              <h2 className="text-2xl font-bold text-white mb-1">
                Sign in to skill<span className="text-[#f6c648]">Kwiz</span>
              </h2>
              <p className="text-sm text-[#c3dfff] mb-5">
                Access your demo assessment workspace or create a new account.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="home-login-email"
                    className="block text-sm font-medium text-white mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="home-login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white text-gray-900 px-3.5 py-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-login-password"
                    className="block text-sm font-medium text-white mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="home-login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-white text-gray-900 px-3.5 py-2.5 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-600 hover:text-gray-900"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-sm text-[#ffe2e6] bg-[#f73e5d]/30 border border-[#f73e5d] rounded-md px-3 py-2"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label className="flex items-center text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 mr-2 accent-[#f6c648]"
                    />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[#c3dfff] hover:text-white underline underline-offset-2"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white py-2.5 rounded-full font-semibold hover:bg-[#e12d4b] transition-colors shadow-md"
                >
                  Sign In
                </button>

                <p className="text-center text-sm text-white/90 pt-1">
                  New to SkillKwiz?{" "}
                  <Link
                    href="/signup"
                    className="font-semibold text-[#f6c648] hover:underline"
                  >
                    Create an account (Sign Up)
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Thank You / Feedback Popup */}
      <ThankYouModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalContent.title}
        message={modalContent.message}
        note={modalContent.note}
      />

      {/* Video Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="SkillKwiz overview video"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModalOpen(false)}
              aria-label="Close video modal"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 text-white hover:text-[#f6c648] text-sm font-medium"
            >
              Close <X className="w-5 h-5" />
            </button>
            <VideoPlayer
              src="/images/aboutpage/about_video.mp4"
              title="SkillKwiz Skill Assessments Overview"
              thumbnailTimeSec={6.2}
            />
          </div>
        </div>
      )}
    </section>
  );
}
