"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">Login</h1>
      <p className="text-center text-gray-200 mb-6 text-sm">
        Sign in to access your demo {userType} workspace
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            aria-pressed={userType === "employee"}
            className={`flex items-center justify-center py-2.5 px-4 rounded-md text-sm font-medium text-white transition-colors ${
              userType === "employee"
                ? "bg-[#00418d] ring-2 ring-[#f6c648]"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            aria-pressed={userType === "employer"}
            className={`flex items-center justify-center py-2.5 px-4 rounded-md text-sm font-medium text-white transition-colors ${
              userType === "employer"
                ? "bg-[#00418d] ring-2 ring-[#f6c648]"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="services-login-email" className="block mb-1.5 text-sm">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="services-login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full bg-[#1e293b] rounded pl-10 pr-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="services-login-password" className="block mb-1.5 text-sm">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="services-login-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-[#1e293b] rounded pl-10 pr-10 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            onClick={() => setForgotOpen(true)}
            className="text-[#c3dfff] hover:text-white underline underline-offset-2 text-sm"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-full bg-[#f73e5d] text-white hover:bg-[#e12d4b] transition-colors font-semibold shadow-md"
        >
          Login (Demo)
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-1">
          <p className="text-gray-200 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-[#f6c648] font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </form>

      <ThankYouModal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Password Reset"
        message="Password reset is disabled in this front-end demo. Please contact info@skillkwiz.com if you need help accessing a live account."
        note="No email was sent."
      />
    </div>
  );
}
