"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";

interface ScheduleAssessmentProps {
  onSubmit?: () => void;
}

const employers = [
  { id: "microsoft", name: "Microsoft", skills: "C#, SQL Server, Web 2.0, and React" },
  { id: "google", name: "Google", skills: "Algorithms, Cloud Fundamentals, and TypeScript" },
  { id: "amazon", name: "Amazon", skills: "Java, Distributed Systems, and SQL" },
  { id: "meta", name: "Meta", skills: "React, JavaScript, and Front-end Architecture" },
];

export default function ScheduleAssessment({
  onSubmit,
}: ScheduleAssessmentProps) {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const activeEmployer =
    employers.find((e) => e.id === selectedCompany) || employers[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form onSubmit={handleSubmit} className="text-white space-y-6">
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-1.5">
          Schedule Assessment
        </h1>
        <p className="text-sm text-[#c3dfff]">
          Register for your preferred skill assessment slot (demo)
        </p>
      </div>

      <p className="text-center text-sm sm:text-base text-white/90">
        Great! Multiple employers have authorized you to take a skill assessment
        with SkillKwiz. Choose one below—you can revisit this page to schedule
        for others.
      </p>

      {/* Company Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {employers.map((emp) => {
          const active = selectedCompany === emp.id;
          return (
            <button
              key={emp.id}
              type="button"
              onClick={() => setSelectedCompany(emp.id)}
              aria-pressed={active}
              className={`flex items-center justify-center gap-2 bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm font-medium text-white hover:bg-[#334155] transition-colors ${
                active ? "ring-2 ring-[#f6c648]" : ""
              }`}
            >
              <span
                className={`w-3 h-3 rounded-full ${
                  active ? "bg-green-400" : "bg-gray-500"
                }`}
              />
              {emp.name}
            </button>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="bg-[#00418d]/80 border border-white/15 rounded-lg p-4 flex items-start gap-3 text-sm">
        <Info className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
        <p>
          <strong>{activeEmployer.name}</strong> has authorized you to take an
          assessment for {activeEmployer.skills}. (Sample demo data)
        </p>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sched-country" className="block text-sm mb-1.5">
            Select Country
          </label>
          <select
            id="sched-country"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>India</option>
            <option>United States</option>
            <option>United Kingdom</option>
          </select>
        </div>

        <div>
          <label htmlFor="sched-zip" className="block text-sm mb-1.5">
            Select Zip / PIN Code
          </label>
          <select
            id="sched-zip"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option value="560041">560041 (Jayanagar, Bangalore)</option>
            <option value="110001">110001</option>
            <option value="110002">110002</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="sched-centre" className="block text-sm mb-1.5">
            Select Testing Centre
          </label>
          <select
            id="sched-centre"
            className="w-full bg-[#1e293b] rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
          >
            <option>SkillKwiz Secure Centre — Bangalore</option>
            <option>SkillKwiz Partner Centre — Hyderabad</option>
            <option>SkillKwiz Partner Centre — Pune</option>
          </select>
        </div>

        <div>
          <label htmlFor="sched-date" className="block text-sm mb-1.5">
            Select a Date
          </label>
          <div className="relative flex items-center bg-[#1e293b] rounded-lg px-3.5 py-2.5">
            <Calendar className="w-4 h-4 text-[#f6c648] mr-2 shrink-0" />
            <input
              id="sched-date"
              type="date"
              className="w-full bg-transparent text-sm text-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sched-time" className="block text-sm mb-1.5">
            Select Time
          </label>
          <div className="relative flex items-center bg-[#1e293b] rounded-lg px-3.5 py-2.5">
            <Clock className="w-4 h-4 text-[#f6c648] mr-2 shrink-0" />
            <input
              id="sched-time"
              type="time"
              className="w-full bg-transparent text-sm text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center pt-2">
        <button
          type="submit"
          className="px-12 py-2.5 rounded-full bg-[#f73e5d] text-white font-semibold hover:bg-[#e12d4b] transition-colors shadow-md"
        >
          Submit Schedule Request
        </button>
      </div>
    </form>
  );
}
