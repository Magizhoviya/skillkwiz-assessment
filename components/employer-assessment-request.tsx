"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

interface EmployerAssessmentRequestProps {
  onSubmit?: () => void;
}

const availableSkills = ["C++", "Python", "C#", "Java", "SQL", "React"];

export default function EmployerAssessmentRequest({
  onSubmit,
}: EmployerAssessmentRequestProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [fileName, setFileName] = useState("");

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form onSubmit={handleSubmit} className="text-white space-y-5">
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-1">
          Employer Skill Assessment Request
        </h1>
        <p className="text-xs sm:text-sm text-[#c3dfff]">
          Demo request form — no real payment or submission occurs.
        </p>
      </div>

      {/* Candidate Name */}
      <div>
        <label className="block text-sm mb-1.5">Candidate Name</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="First Name"
            aria-label="Candidate First Name"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          />
          <input
            type="text"
            placeholder="Last Name"
            aria-label="Candidate Last Name"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ear-email" className="block text-sm mb-1.5">
            Candidate Email
          </label>
          <input
            id="ear-email"
            type="email"
            placeholder="Enter Email"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          />
        </div>

        <div>
          <label htmlFor="ear-phone" className="block text-sm mb-1.5">
            Candidate Phone
          </label>
          <input
            id="ear-phone"
            type="tel"
            placeholder="Enter Phone No."
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ear-id" className="block text-sm mb-1.5">
            Candidate ID Type
          </label>
          <select
            id="ear-id"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>PAN Card</option>
            <option>Aadhaar Card</option>
            <option>Voter ID</option>
            <option>Passport</option>
          </select>
        </div>

        <div>
          <label htmlFor="ear-resume" className="block text-sm mb-1.5">
            Upload Resume <span className="text-[#f73e5d]">*</span>
          </label>
          <label className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white hover:bg-[#334155] flex items-center cursor-pointer transition-colors">
            <Upload className="w-4 h-4 mr-2 text-[#f6c648] shrink-0" />
            <span className="truncate">
              {fileName || "Upload candidate resume"}
            </span>
            <input
              id="ear-resume"
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) =>
                setFileName(e.target.files?.[0]?.name || "")
              }
            />
          </label>
        </div>
      </div>

      {/* Skills */}
      <div>
        <label className="block text-sm mb-1.5">Skills</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <select
            aria-label="Job Family"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>Job Family</option>
            <option>IT</option>
            <option>Accounting</option>
            <option>Finance</option>
            <option>Law</option>
            <option>Pharmacy</option>
            <option>Architecture</option>
          </select>
          <select
            aria-label="Skills Family"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>Skills Family</option>
            <option>Programming Languages</option>
            <option>Frameworks</option>
            <option>Databases</option>
          </select>
        </div>

        <div className="bg-[#1e293b] rounded-lg p-3 flex flex-wrap gap-2">
          {availableSkills.map((skill) => {
            const active = selectedSkills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                aria-pressed={active}
                className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#f6c648] text-[#042578]"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cost Unit & Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          aria-label="Cost Unit Department"
          className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
        >
          <option>HR</option>
          <option>Finance</option>
          <option>Operations</option>
        </select>
        <select
          aria-label="Cost Unit Team"
          className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
        >
          <option>Talent Acquisition</option>
          <option>Recruitment</option>
          <option>Staffing</option>
        </select>
        <select
          aria-label="Select Credit Card"
          className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
        >
          <option>ICICI Card</option>
          <option>HDFC Card</option>
          <option>SBI Card</option>
          <option>Axis Card</option>
        </select>
      </div>

      <p className="text-center text-xs text-white/75">
        Demo form only: no authorization or payment debit occurs.
      </p>

      <div className="flex justify-center pt-1">
        <button
          type="submit"
          className="px-10 py-2.5 rounded-full bg-[#f73e5d] text-white font-semibold hover:bg-[#e12d4b] transition-colors shadow-md"
        >
          Submit Request
        </button>
      </div>
    </form>
  );
}
