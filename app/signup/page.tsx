"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, UserPlus, CheckCircle2 } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

export default function SignUpPage() {
  const [role, setRole] = useState<"employee" | "employer">("employee");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (password.length < 8) {
      next.password = "Password must be at least 8 characters long.";
    }
    if (confirmPassword !== password) {
      next.confirmPassword = "Passwords do not match.";
    }
    if (!agree) {
      next.agree = "Please acknowledge the demo notice to continue.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedName(fullName.trim());
    setModalOpen(true);
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <section className="py-10 md:py-14 bg-gradient-to-br from-[#042578] via-[#00418d] to-[#0a3a7a] min-h-[calc(100vh-140px)] flex items-center">
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left info panel */}
          <div className="lg:col-span-5 bg-[#f4f8ff] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#dce8f8]">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Image
                  src="/images/logo.png"
                  alt="skillKwiz emblem"
                  width={40}
                  height={39}
                  className="w-10 h-10 object-contain"
                />
                <span className="text-2xl font-bold tracking-tight">
                  <span className="text-[#00418d]">skill</span>
                  <span className="text-[#f73e5d]">Kwiz</span>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3 leading-tight">
                Create Your SkillKwiz Account
              </h1>
              <p className="text-sm text-gray-700 leading-relaxed mb-5">
                Join SkillKwiz to explore verified skill assessments, structured
                evaluation workflows, and simplified hiring.
              </p>

              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#00418d] shrink-0 mt-0.5" />
                  <span>
                    Evaluate technical, professional, and soft skills in secure
                    environments.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#00418d] shrink-0 mt-0.5" />
                  <span>
                    Access structured candidate reports to support hiring
                    decisions.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#00418d] shrink-0 mt-0.5" />
                  <span>
                    Flexible role options for both candidates (employees) and
                    employers.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-xl bg-white border border-[#d6e6fa] p-3.5 text-xs text-gray-600">
              <strong className="text-[#00418d]">Demo Notice:</strong> This
              front-end assessment validates your inputs locally and shows a
              confirmation popup. No data is sent to a backend server and no real
              account is created.
            </div>
          </div>

          {/* Right form panel */}
          <div className="lg:col-span-7 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#00418d] mb-4 flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#f73e5d]" />
              Sign Up Details
            </h2>

            {/* Role toggle */}
            <fieldset className="mb-5">
              <legend className="text-sm font-medium text-gray-700 mb-2">
                Account Type
              </legend>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("employee")}
                  aria-pressed={role === "employee"}
                  className={`py-2.5 px-4 rounded-lg border text-sm font-semibold transition-all ${
                    role === "employee"
                      ? "bg-[#00418d] text-white border-[#00418d]"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  Candidate / Employee
                </button>
                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  aria-pressed={role === "employer"}
                  className={`py-2.5 px-4 rounded-lg border text-sm font-semibold transition-all ${
                    role === "employer"
                      ? "bg-[#00418d] text-white border-[#00418d]"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  Employer / Recruiter
                </button>
              </div>
            </fieldset>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name <span className="text-[#f73e5d]">*</span>
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                  required
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#d62441]" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address <span className="text-[#f73e5d]">*</span>
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                  required
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#d62441]" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Password <span className="text-[#f73e5d]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      aria-invalid={Boolean(errors.password)}
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 pr-10 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-800"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs text-[#d62441]" role="alert">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="signup-confirm"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Confirm Password <span className="text-[#f73e5d]">*</span>
                  </label>
                  <input
                    id="signup-confirm"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                    required
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-[#d62441]" role="alert">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="h-4 w-4 mt-0.5 accent-[#00418d]"
                  />
                  <span>
                    I understand this is a front-end demonstration form with no
                    live backend account creation.
                  </span>
                </label>
                {errors.agree && (
                  <p className="mt-1 text-xs text-[#d62441]" role="alert">
                    {errors.agree}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#f73e5d] text-white font-semibold hover:bg-[#e12d4b] transition-colors shadow-md"
              >
                Create Demo Account
              </button>

              <p className="text-center text-sm text-gray-600 pt-1">
                Already have an account?{" "}
                <Link
                  href="/services"
                  className="font-semibold text-[#00418d] hover:underline"
                >
                  Go to Services Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>

      <ThankYouModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Thank You for Signing Up!"
        message={`Thank you, ${submittedName || "Guest"}! Your ${
          role === "employer" ? "Employer" : "Candidate / Employee"
        } sign-up form was validated successfully.`}
        note="Demo notice: No real account was registered because this project does not have a live backend connected."
        buttonText="Done"
      />
    </section>
  );
}
