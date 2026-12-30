"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ThankYouModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  note?: string;
  buttonText?: string;
  onAction?: () => void;
}

export default function ThankYouModal({
  open,
  onClose,
  title = "Thank You!",
  message,
  note,
  buttonText = "Close",
  onAction,
}: ThankYouModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePrimaryClick = () => {
    if (onAction) {
      onAction();
    } else {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white text-[#272727] shadow-2xl border border-gray-200 p-6 sm:p-8 text-center animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9 text-green-600" />
        </div>

        <h2
          id="thank-you-modal-title"
          className="text-2xl font-bold text-[#00418d] mb-2"
        >
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
          {message}
        </p>

        {note && (
          <p className="text-xs text-gray-500 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 mb-5">
            {note}
          </p>
        )}

        <button
          type="button"
          onClick={handlePrimaryClick}
          className="w-full sm:w-auto min-w-[160px] px-7 py-2.5 rounded-full bg-[#00418d] text-white font-semibold hover:bg-[#042578] transition-colors shadow-sm"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
