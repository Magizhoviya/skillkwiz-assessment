"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, Download } from "lucide-react";
import { triggerFileDownload } from "@/lib/download";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  gender: "male" | "female";
  company: string;
  jobFamily: string;
  skills: string[];
  percentile: number;
  location: string;
  color: string;
}

const sampleCandidates: Candidate[] = [
  {
    id: 1,
    name: "Sample Candidate A",
    initial: "A",
    gender: "male",
    company: "SkillKwiz (Demo)",
    jobFamily: "software",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Sample Candidate B",
    initial: "B",
    gender: "female",
    company: "SkillKwiz (Demo)",
    jobFamily: "data",
    skills: ["Python", "SQL"],
    percentile: 91,
    location: "Bangalore",
    color: "bg-amber-600",
  },
  {
    id: 3,
    name: "Sample Candidate C",
    initial: "C",
    gender: "male",
    company: "SkillKwiz (Demo)",
    jobFamily: "software",
    skills: ["C#", "Python", "SQL"],
    percentile: 78,
    location: "Hyderabad",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Sample Candidate D",
    initial: "D",
    gender: "female",
    company: "SkillKwiz (Demo)",
    jobFamily: "design",
    skills: ["Java", "SQL"],
    percentile: 88,
    location: "Pune",
    color: "bg-blue-700",
  },
];

export default function EmployerCandidateList() {
  const [query, setQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobFamilyFilter, setJobFamilyFilter] = useState("");
  const [genderFilters, setGenderFilters] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleGender = (gender: string) => {
    setGenderFilters((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const clearAll = () => {
    setQuery("");
    setLocationFilter("");
    setJobFamilyFilter("");
    setGenderFilters([]);
    setSelectedSkills([]);
  };

  const filteredCandidates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();
    return sampleCandidates.filter((c) => {
      const matchesQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));
      const matchesLoc = !loc || c.location.toLowerCase().includes(loc);
      const matchesJob = !jobFamilyFilter || c.jobFamily === jobFamilyFilter;
      const matchesGender =
        genderFilters.length === 0 || genderFilters.includes(c.gender);
      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((sk) => c.skills.includes(sk));
      return (
        matchesQ &&
        matchesLoc &&
        matchesJob &&
        matchesGender &&
        matchesSkills
      );
    });
  }, [query, locationFilter, jobFamilyFilter, genderFilters, selectedSkills]);

  const handleViewReport = () => {
    triggerFileDownload(
      "/samples/SkillKwiz_Sample_Report.pdf",
      "SkillKwiz_Sample_Report.pdf"
    );
  };

  return (
    <div className="text-white">
      <p className="text-xs text-[#c3dfff] mb-4">
        Sample candidate entries for demo purposes. Clicking{" "}
        <strong>View Report</strong> downloads{" "}
        <code>SkillKwiz_Sample_Report.pdf</code>.
      </p>

      {/* Responsive Search Bar */}
      <div className="bg-[#1a2b4a] rounded-xl overflow-hidden mb-6 border border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          <div className="flex items-center px-3.5 py-2.5">
            <Search className="w-4 h-4 mr-2 text-gray-300 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name or Skill"
              aria-label="Search by candidate name or skill"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-gray-400"
            />
          </div>
          <div className="flex items-center px-3.5 py-2.5">
            <MapPin className="w-4 h-4 mr-2 text-gray-300 shrink-0" />
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Location"
              aria-label="Filter by location"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-gray-400"
            />
          </div>
          <div className="flex items-center px-3.5 py-2.5">
            <select
              value={jobFamilyFilter}
              onChange={(e) => setJobFamilyFilter(e.target.value)}
              aria-label="Filter by job family"
              className="w-full bg-[#1a2b4a] text-sm focus:outline-none text-white"
            >
              <option value="">All Job Families</option>
              <option value="software">Software Development</option>
              <option value="data">Data Science</option>
              <option value="design">Design</option>
            </select>
          </div>
          <div className="flex items-center justify-end gap-3 px-3.5 py-2.5">
            <button
              type="button"
              onClick={clearAll}
              className="text-sm text-[#c3dfff] hover:text-white underline underline-offset-2"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Filter Section */}
        <div className="md:col-span-1">
          <div className="bg-[#234585] rounded-xl overflow-hidden border border-white/10">
            <div className="px-4 py-3 text-base font-semibold bg-[#1c386e]">
              Filters
            </div>

            <div className="border-t border-white/15 p-4">
              <h3 className="text-sm font-semibold mb-2 text-[#f6c648]">
                Gender
              </h3>
              <div className="space-y-1.5 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={genderFilters.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 accent-[#f6c648]"
                  />
                  Male
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={genderFilters.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 accent-[#f6c648]"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="border-t border-white/15 p-4">
              <h3 className="text-sm font-semibold mb-2 text-[#f6c648]">
                Skills
              </h3>
              <div className="space-y-1.5 text-sm">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 accent-[#f6c648]"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="md:col-span-3 space-y-3">
          {filteredCandidates.length === 0 ? (
            <div className="bg-white/10 rounded-xl p-6 text-center text-sm text-white/85">
              No sample candidates match the selected filters.{" "}
              <button
                type="button"
                onClick={clearAll}
                className="text-[#f6c648] underline ml-1"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#234585]/90 border border-white/10 rounded-xl p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-full ${candidate.color} flex items-center justify-center text-white text-lg font-bold shrink-0`}
                    >
                      {candidate.initial}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold leading-tight">
                        {candidate.name}
                      </h3>
                      <p className="text-xs text-[#c3dfff]">
                        {candidate.company}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs sm:text-sm text-white/90">
                        <span>Skills: {candidate.skills.join(", ")}</span>
                        <span className="text-white/40">|</span>
                        <span>Percentile: {candidate.percentile}</span>
                        <span className="text-white/40">|</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {candidate.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleViewReport}
                    className="inline-flex items-center justify-center gap-2 bg-[#00a8e8] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#0092ca] transition-colors shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    View Report
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
