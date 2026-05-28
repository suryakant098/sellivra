import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | Sellivra",
  description:
    "Read the terms that apply when using Sellivra's candidate network and hiring request forms.",
};

const terms = [
  {
    title: "1. Use of Sellivra",
    body: "Sellivra provides a referral-oriented talent network for B2B inside sales professionals and hiring companies. By using this website or submitting a form, you agree to use Sellivra honestly, lawfully, and only for genuine hiring or career-related purposes.",
  },
  {
    title: "2. Candidate Submissions",
    body: "Candidates may submit profile details, resumes, preferences, and sales experience for review. Submission does not create an employment relationship, agency relationship, or guarantee that Sellivra will refer the candidate to any company.",
  },
  {
    title: "3. Accuracy of Information",
    body: "You are responsible for ensuring that all information you submit is accurate, current, and not misleading. Sellivra may decline, remove, or stop processing submissions that appear incomplete, false, inappropriate, or unsuitable for the platform.",
  },
  {
    title: "4. Referral Process",
    body: "Sellivra may review candidate information and share suitable profiles with hiring companies where there appears to be a relevant opportunity. Hiring companies make their own decisions regarding interviews, offers, compensation, and employment terms.",
  },
  {
    title: "5. No Guarantee of Placement",
    body: "Sellivra does not guarantee interviews, job offers, employment, salary outcomes, hiring timelines, or successful placement. Any hiring decision is made independently by the hiring company.",
  },
  {
    title: "6. Hiring Company Requests",
    body: "Hiring companies that submit requirements agree to provide genuine role information and use candidate details only for evaluating relevant hiring opportunities. Candidate information should not be misused, sold, or shared beyond the hiring purpose.",
  },
  {
    title: "7. Platform Rights",
    body: "Sellivra may update, modify, pause, restrict, or discontinue parts of the platform, forms, workflows, or referral process at any time. Sellivra may also contact users based on submitted information for operational or opportunity-related purposes.",
  },
  {
    title: "8. Limitation of Liability",
    body: "Sellivra is provided on an as-available basis. To the fullest extent permitted by law, Sellivra is not liable for indirect losses, missed opportunities, hiring decisions, data transmission issues, third-party conduct, or outcomes resulting from use of the platform.",
  },
  {
    title: "9. Contact",
    body: "For questions about these Terms of Use, contact Sellivra at hello@sellivra.com.",
  },
];

export default function TermsOfUsePage() {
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
            Terms of Use
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            These Terms of Use explain the basic rules that apply when
            candidates, hiring companies, and visitors use Sellivra.
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Last updated: May 28, 2026
          </p>
        </section>

        <section className="glass-card mt-12 rounded-[2rem] p-6 sm:p-10">
          <div className="space-y-9">
            {terms.map((section) => (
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