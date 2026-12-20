"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatusMessage({ type: "error", text: "Please enter your name." });
      return;
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (!trimmedMessage) {
      setStatusMessage({ type: "error", text: "Please enter a message." });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          inquiryType,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatusMessage({
          type: "error",
          text:
            data.error || "Unable to send your message. Please try again later.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: data.message || "Your message has been sent successfully!",
      });
      setName("");
      setEmail("");
      setPhone("");
      setInquiryType("General Inquiry");
      setMessage("");
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#0b0b0f] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            title="Contact Me"
            description="Send a message using the form below or connect via my contact links."
          />

          {/* 2-Column Form Layout */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                aria-label="Name"
                disabled={isSubmitting}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (statusMessage) setStatusMessage(null);
                }}
                placeholder="Name *"
                className="w-full rounded-lg border border-white/10 bg-[#15151e] px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-purple-500 focus:outline-none disabled:opacity-60"
              />
              <input
                type="email"
                required
                aria-label="Email"
                disabled={isSubmitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (statusMessage) setStatusMessage(null);
                }}
                placeholder="Email *"
                className="w-full rounded-lg border border-white/10 bg-[#15151e] px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-purple-500 focus:outline-none disabled:opacity-60"
              />
              <input
                type="tel"
                aria-label="Phone Number"
                disabled={isSubmitting}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number (Optional)"
                className="w-full rounded-lg border border-white/10 bg-[#15151e] px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-purple-500 focus:outline-none disabled:opacity-60"
              />
              <select
                aria-label="Inquiry Type"
                disabled={isSubmitting}
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#15151e] px-4 py-3.5 text-sm text-zinc-300 transition-colors focus:border-purple-500 focus:outline-none disabled:opacity-60"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Project Collaboration">
                  Project Collaboration
                </option>
                <option value="Internship / Opportunity">
                  Internship / Opportunity
                </option>
              </select>
            </div>

            <textarea
              rows={5}
              required
              aria-label="Message"
              disabled={isSubmitting}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (statusMessage) setStatusMessage(null);
              }}
              placeholder="Write your message... *"
              className="w-full resize-none rounded-lg border border-white/10 bg-[#15151e] px-4 py-3.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-purple-500 focus:outline-none disabled:opacity-60"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-xs text-zinc-500">
                * Required fields
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-transparent px-8 py-2.5 text-sm font-semibold text-white transition-colors hover:border-purple-500 hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send"
                )}
              </button>
            </div>

            {statusMessage ? (
              <div
                role="status"
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  statusMessage.type === "success"
                    ? "border-purple-500/30 bg-purple-500/10 text-purple-200"
                    : "border-red-500/30 bg-red-500/10 text-red-200"
                }`}
              >
                {statusMessage.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-400" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                )}
                <span>{statusMessage.text}</span>
              </div>
            ) : null}
          </form>

          {/* Compact Contact Strip */}
          <div className="mt-10 grid gap-4 rounded-xl border border-white/10 bg-[#14141c] p-5 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2.5 text-zinc-400">
              <Mail className="h-4 w-4 shrink-0 text-purple-400" />
              {PERSONAL_INFO.email ? (
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="truncate text-zinc-200 transition-colors hover:text-purple-300"
                >
                  {PERSONAL_INFO.email}
                </a>
              ) : (
                <span className="truncate text-zinc-500">
                  Email — Not added yet
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 text-zinc-400">
              <GithubIcon className="h-4 w-4 shrink-0 text-purple-400" />
              {PERSONAL_INFO.githubUrl ? (
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-zinc-200 transition-colors hover:text-purple-300"
                >
                  GitHub Profile
                </a>
              ) : (
                <span className="truncate text-zinc-500">
                  GitHub — Not added yet
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 text-zinc-400">
              <LinkedinIcon className="h-4 w-4 shrink-0 text-purple-400" />
              {PERSONAL_INFO.linkedinUrl ? (
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-zinc-200 transition-colors hover:text-purple-300"
                >
                  LinkedIn Profile
                </a>
              ) : (
                <span className="truncate text-zinc-500">
                  LinkedIn — Not added yet
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 text-zinc-400">
              <MapPin className="h-4 w-4 shrink-0 text-purple-400" />
              <span className="truncate text-zinc-200">
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
