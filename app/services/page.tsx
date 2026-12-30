"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import ThankYouModal from "@/components/thank-you-modal";

export default function ServicesPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(null);

  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  const [popup, setPopup] = useState<{
    open: boolean;
    title: string;
    message: string;
    note?: string;
    buttonText: string;
    onAction?: () => void;
  }>({
    open: false,
    title: "",
    message: "",
    buttonText: "Close",
  });

  const closePopup = () => setPopup((p) => ({ ...p, open: false }));

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleEmployeeRegistrationComplete = () => {
    setPopup({
      open: true,
      title: "Registration Successful!",
      message:
        "Thank you! Your employee registration form has been submitted. You can now proceed to schedule your assessment.",
      note: "Demo notice: No real data is persisted to a backend.",
      buttonText: "Continue to Assessment",
      onAction: () => {
        closePopup();
        setEmployeeScreen("assessment");
      },
    });
  };

  const handleEmployerRegistrationComplete = () => {
    setPopup({
      open: true,
      title: "Registration Successful!",
      message:
        "Thank you! Your employer registration form has been submitted. You can now explore the employer workspace.",
      note: "Demo notice: No real data is persisted to a backend.",
      buttonText: "Continue to Profile",
      onAction: () => {
        closePopup();
        setEmployerScreen("profile");
      },
    });
  };

  const handleScheduleSubmit = () => {
    setPopup({
      open: true,
      title: "Thank You — Assessment Scheduled!",
      message:
        "Your demo assessment slot request has been recorded. A real confirmation email will be sent once connected to a backend service.",
      note: "Demo notice: No actual booking was created.",
      buttonText: "Done",
      onAction: closePopup,
    });
  };

  const handleEmployerAssessmentSubmit = () => {
    setPopup({
      open: true,
      title: "Thank You — Request Submitted!",
      message:
        "Your demo skill assessment request has been received. You can view sample candidate reports in the Candidate List tab.",
      note: "Demo notice: No card was charged and no live request was sent.",
      buttonText: "View Candidate List",
      onAction: () => {
        closePopup();
        setEmployerScreen("candidates");
      },
    });
  };

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#050e2d] relative overflow-x-clip py-10 md:py-12">
      {/* Real existing background asset (replaces missing /images/background.png) */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/servicespage/services-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-[#050e2d]/45" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isLoggedIn ? (
          <div className="bg-[#0a1d4d]/90 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-sm max-w-md mx-auto shadow-2xl">
            <LoginForm onLogin={handleLogin} />
          </div>
        ) : (
          <>
            {/* Top helper bar */}
            <div className="flex items-center justify-between gap-4 mb-4">
              {userType === "employee" && employeeScreen === "assessment" ? (
                <button
                  type="button"
                  onClick={() => setEmployeeScreen("registration")}
                  className="inline-flex items-center gap-1 text-white hover:text-[#f6c648] text-sm font-medium"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back to Registration
                </button>
              ) : (
                <span className="text-xs sm:text-sm text-[#c3dfff]">
                  Demo {userType === "employer" ? "Employer" : "Employee"} Workspace
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsLoggedIn(false);
                  setUserType(null);
                }}
                className="text-xs sm:text-sm px-3.5 py-1.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              >
                Switch Role / Log Out
              </button>
            </div>

            {userType === "employee" ? (
              <div className="bg-[#0a1d4d]/90 border border-white/15 rounded-2xl p-5 sm:p-8 backdrop-blur-sm shadow-2xl">
                {employeeScreen === "registration" ? (
                  <EmployeeRegistration
                    onNext={handleEmployeeRegistrationComplete}
                  />
                ) : (
                  <ScheduleAssessment onSubmit={handleScheduleSubmit} />
                )}
              </div>
            ) : (
              <>
                {employerScreen === "registration" ? (
                  <div className="bg-[#0a1d4d]/90 border border-white/15 rounded-2xl p-5 sm:p-8 backdrop-blur-sm shadow-2xl">
                    <EmployerRegistration
                      onSubmit={handleEmployerRegistrationComplete}
                    />
                  </div>
                ) : (
                  <>
                    {/* Employer Navigation Tabs */}
                    <div className="bg-white/15 backdrop-blur-sm rounded-xl p-1 mb-4 border border-white/15">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("profile")}
                          className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                            employerScreen === "profile"
                              ? "bg-[#00418d] text-[#f6c648] shadow"
                              : "text-white hover:bg-white/10"
                          }`}
                        >
                          Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("assessment")}
                          className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                            employerScreen === "assessment"
                              ? "bg-[#00418d] text-[#f6c648] shadow"
                              : "text-white hover:bg-white/10"
                          }`}
                        >
                          Assessment Request
                        </button>
                        <button
                          type="button"
                          onClick={() => setEmployerScreen("candidates")}
                          className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                            employerScreen === "candidates"
                              ? "bg-[#00418d] text-[#f6c648] shadow"
                              : "text-white hover:bg-white/10"
                          }`}
                        >
                          Candidate List
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#0a1d4d]/90 border border-white/15 rounded-2xl p-5 sm:p-8 backdrop-blur-sm shadow-2xl">
                      {employerScreen === "profile" && <EmployerProfile />}
                      {employerScreen === "assessment" && (
                        <EmployerAssessmentRequest
                          onSubmit={handleEmployerAssessmentSubmit}
                        />
                      )}
                      {employerScreen === "candidates" && (
                        <EmployerCandidateList />
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}
      </div>

      {/* Thank You Popup */}
      <ThankYouModal
        open={popup.open}
        onClose={closePopup}
        title={popup.title}
        message={popup.message}
        note={popup.note}
        buttonText={popup.buttonText}
        onAction={popup.onAction}
      />
    </div>
  );
}
