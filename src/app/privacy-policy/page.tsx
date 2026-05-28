import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Sellivra",
  description:
    "Read how Sellivra collects, stores, protects and shares candidate and recruiter information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "Sellivra may collect your name, email address, WhatsApp number, LinkedIn profile, location, resume, work preferences, compensation details, sales experience, tools used, and other information you submit through our forms. For hiring companies, we may collect company name, hiring manager name, work email, role requirements, hiring timeline, and related notes.",
  },
  {
    title: "2. Resume Storage",
    body: "When you upload a resume, Sellivra may store the file in a secure Google Drive folder connected to our internal workflow. Resume links may be recorded in Google Sheets so our team can review profiles and manage referral opportunities.",
  },
  {
    title: "3. Candidate Consent",
    body: "By submitting your profile and checking the consent box, you allow Sellivra to store your information and share relevant details with hiring companies for referral opportunities. You should submit only accurate information that you are comfortable having reviewed for hiring purposes.",
  },
  {
    title: "4. Data Sharing With Hiring Companies",
    body: "Sellivra may share candidate profiles, resumes, role preferences, experience details, and contact information with relevant hiring companies when there appears to be a suitable opportunity. We do not sell candidate data as a standalone product.",
  },
  {
    title: "5. How We Use Information",
    body: "We use submitted information to review candidate profiles, identify possible role matches, contact candidates or hiring managers, manage referral opportunities, improve our process, and maintain internal records.",
  },
  {
    title: "6. Data Protection",
    body: "Sellivra aims to handle submitted information responsibly using access-controlled tools and reasonable operational safeguards. However, no online storage or transmission method can be guaranteed to be completely secure.",
  },
  {
    title: "7. Data Updates and Removal",
    body: "Candidates may request correction or removal of their submitted information by contacting Sellivra. We may retain limited records where required for operational, legal, dispute-resolution, or legitimate business purposes.",
  },
  {
    title: "8. Contact",
    body: "For privacy questions, data correction requests, or removal requests, contact Sellivra at hello@sellivra.com.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen px-6 py-10 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          Back to Home
        </Link>

        <section className="mt-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Legal
          </p>
          <h1 className="gradient-text text-4xl font-bold tracking-tight sm:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            This Privacy Policy explains how Sellivra collects, stores, uses,
            and shares information submitted by candidates and hiring companies.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Last updated: May 28, 2026
          </p>
        </section>

        <section className="glass-card mt-12 rounded-[2rem] p-6 sm:p-10">
          <div className="space-y-9">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-semibold text-white">
                  {section.title}
                </h2>
                <p className="mt-3 leading-8 text-slate-400">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}