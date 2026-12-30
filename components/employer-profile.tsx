import { Edit } from "lucide-react";
import Image from "next/image";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-white/10 rounded-xl p-5 sm:p-6">
        <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-gray-200 border-2 border-[#f6c648] flex-shrink-0">
          <Image
            src="/images/homepage/5.png"
            alt="Sample employer profile portrait"
            width={144}
            height={144}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">
                Sample Employer Profile
              </h1>
              <h2 className="text-lg text-[#c3dfff] mb-3">Demo Organization</h2>
            </div>
            <button
              type="button"
              aria-label="Edit profile (demo)"
              className="self-center md:self-auto text-white hover:text-[#f6c648] transition-colors p-2 rounded-md hover:bg-white/10"
            >
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-1.5 text-sm sm:text-base">
            <p>
              <span className="font-semibold text-[#f6c648]">Department: </span>
              Human Resources
            </p>
            <p>
              <span className="font-semibold text-[#f6c648]">Contact No: </span>
              +91-00000-00000 (Sample)
            </p>
          </div>
          <p className="mt-3 text-xs text-white/70">
            Sample placeholder profile shown for front-end demonstration only.
          </p>
        </div>
      </div>
    </div>
  );
}
