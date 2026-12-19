"use client";

import { useEffect } from "react";
import { FileText, X, UploadCloud } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-purple-500/30 bg-[#111118] p-6 shadow-2xl shadow-purple-950/40 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume modal"
          className="absolute top-4 right-4 rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-400 transition-colors hover:border-purple-500/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-purple-300">
          <FileText className="h-6 w-6" />
        </div>

        <h3
          id="resume-modal-title"
          className="text-xl font-semibold text-white"
        >
          Resume PDF Placeholder
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          A resume PDF has not been attached yet. To enable direct PDF downloads,
          place your resume file in the project&apos;s{" "}
          <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-xs text-purple-300">
            public{PERSONAL_INFO.resumePdfUrl ?? "/Karthik_Talluri_Resume.pdf"}
          </code>{" "}
          directory and update the link target.
        </p>

        <div className="mt-6 rounded-xl border border-dashed border-purple-500/30 bg-[#0a0a0f] p-5 text-center">
          <UploadCloud className="mx-auto mb-2 h-7 w-7 text-purple-400" />
          <p className="text-sm font-medium text-zinc-200">
            {PERSONAL_INFO.name} — Curriculum Vitae (PDF)
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {PERSONAL_INFO.degree} ({PERSONAL_INFO.specialisation})
          </p>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-purple-500"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

