"use client";

import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ArrowRight, FileText, UserRound } from "lucide-react";

type CandidateFormData = {
  fullName: string;
  whatsapp: string;
  email: string;
  linkedin: string;
  roles: string[];
  currentCtc: string;
  expectedCtc: string;
  joiningTime: string;
  workModes: string[];
  location: string;
  buyerType: string;
  strongestSegment: string;
  salesCycle: string;
  dealSizes: string;
  implementation: string;
    industryExperience: string;
  outboundExperience: string[];
  toolsUsed: string[];
  targetMarkets: string[];
  resume: FileList;
  consent: boolean;
};

const roleOptions = [
  "SDR",
  "BDR",
  "Inside Sales Executive",
  "Business Development Executive",
  "Account Executive (SMB)",
  "Account Executive (Mid-Market)",
  "Account Executive (Enterprise)",
  "Account Manager",
  "Customer Success Manager",
  "Sales Operations / RevOps",
  "Sales Team Lead",
  "Sales Manager",
  "Partnerships / Alliances",
  "Other",
];
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
export default function CandidateForm() {
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CandidateFormData>();

  const onSubmit = async (data: CandidateFormData) => {
    const webhookUrl = process.env.NEXT_PUBLIC_SELLIVRA_WEBHOOK_URL;

    if (!webhookUrl) {
      toast.error("Google Sheets connection is not added yet.");
      return;
    }

    try {
      const resumeFile = data.resume?.[0];

      const payload = {
        formType: "candidate",
        submittedAt: new Date().toISOString(),
        ...data,
        resume: resumeFile
          ? {
              fileName: resumeFile.name,
              mimeType: resumeFile.type,
              base64: await fileToBase64(resumeFile),
            }
          : null,
      };

      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });

      toast.success("Your profile has been submitted to Sellivra.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="apply" className="relative px-6 py-24 lg:px-8">
      <div className="absolute right-10 top-32 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.38fr_0.62fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Join The Network
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Get discovered by hiring teams
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-400">
            Submit your profile once and let Sellivra identify relevant B2B
            inside sales opportunities for you.
          </p>

          <div className="glass-card mt-10 rounded-3xl p-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Secure profile submission</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Your information is reviewed for relevant referral
                  opportunities only.
                </p>
              </div>
            </div>
          </div>
        </div>

                <form onSubmit={handleSubmit(onSubmit)} className="glass-card rounded-[2rem] p-6 sm:p-10">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-sm text-cyan-300">Candidate Application</p>
              <h3 className="mt-2 text-2xl font-semibold">Your Profile</h3>
            </div>
            <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
              <UserRound className="h-4 w-4" />
              Step 3 of 3
            </div>
          </div>

                    <div className="mb-10 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="mb-3 block text-sm font-medium text-slate-200">
                Full Name *
              </span>
              <input
                {...register("fullName", {
                  required: "Please enter your full name.",
                })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                placeholder="Your full name"
              />
              {errors.fullName && (
                <span className="mt-2 block text-sm text-rose-300">
                  {errors.fullName.message}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-3 block text-sm font-medium text-slate-200">
                WhatsApp Number *
              </span>
              <input
                {...register("whatsapp", {
                  required: "Please enter your WhatsApp number.",
                })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                placeholder="+91 98765 43210"
              />
              {errors.whatsapp && (
                <span className="mt-2 block text-sm text-rose-300">
                  {errors.whatsapp.message}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-3 block text-sm font-medium text-slate-200">
                Email Address *
              </span>
              <input
                type="email"
                {...register("email", {
                  required: "Please enter your email address.",
                })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                placeholder="you@email.com"
              />
              {errors.email && (
                <span className="mt-2 block text-sm text-rose-300">
                  {errors.email.message}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-3 block text-sm font-medium text-slate-200">
                LinkedIn Profile
              </span>
              <input
                {...register("linkedin")}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                placeholder="linkedin.com/in/yourname"
              />
            </label>
          </div>

          <div className="mt-9">
            <p className="mb-4 text-sm font-medium text-slate-200">
              Which roles are you interested in? *
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {roleOptions.map((role) => (
                <label
                  key={role}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 text-sm text-slate-300 transition hover:border-cyan-300/30 hover:bg-white/[0.05]"
                >
                  <input
                    type="checkbox"
                    value={role}
                    {...register("roles", {
                      required: "Please select at least one role.",
                    })}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  {role}
                </label>
              ))}
            </div>

            {errors.roles && (
              <span className="mt-3 block text-sm text-rose-300">
                {errors.roles.message}
              </span>
            )}
          </div>
          <div className="mt-10 border-t border-white/10 pt-10">
            <h4 className="mb-7 text-lg font-semibold">
              Compensation and work preferences
            </h4>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Current Fixed CTC
                </span>
                <input
                  {...register("currentCtc")}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Example: 5 LPA"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Expected CTC
                </span>
                <input
                  {...register("expectedCtc")}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Example: 7 LPA"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  How soon can you join? *
                </span>
                <select
                  {...register("joiningTime", {
                    required: "Please select your joining availability.",
                  })}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1125] px-4 py-4 text-white outline-none transition focus:border-cyan-300/50"
                >
                  <option value="">Select availability</option>
                  <option value="Immediately">Immediately</option>
                  <option value="Within 15 Days">Within 15 Days</option>
                  <option value="30 Days">30 Days</option>
                  <option value="60 Days">60 Days</option>
                  <option value="90+ Days">90+ Days</option>
                </select>
                {errors.joiningTime && (
                  <span className="mt-2 block text-sm text-rose-300">
                    {errors.joiningTime.message}
                  </span>
                )}
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Where are you based? *
                </span>
                <input
                  {...register("location", {
                    required: "Please enter your current location.",
                  })}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Example: Bengaluru"
                />
                {errors.location && (
                  <span className="mt-2 block text-sm text-rose-300">
                    {errors.location.message}
                  </span>
                )}
              </label>
            </div>

            <div className="mt-7">
              <p className="mb-4 text-sm font-medium text-slate-200">
                Preferred Work Mode *
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {["Remote", "Hybrid", "Onsite"].map((mode) => (
                  <label
                    key={mode}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 text-sm text-slate-300 transition hover:border-cyan-300/30 hover:bg-white/[0.05]"
                  >
                    <input
                      type="checkbox"
                      value={mode}
                      {...register("workModes", {
                        required: "Please select at least one work mode.",
                      })}
                      className="h-4 w-4 accent-cyan-400"
                    />
                    {mode}
                  </label>
                ))}
              </div>

              {errors.workModes && (
                <span className="mt-3 block text-sm text-rose-300">
                  {errors.workModes.message}
                </span>
              )}
            </div>
          </div>
                    <div className="mt-10 border-t border-white/10 pt-10">
            <h4 className="mb-7 text-lg font-semibold">
              Your sales experience
            </h4>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Who do you typically sell to? *
                </span>
                <select
                  {...register("buyerType", {
                    required: "Please select an option.",
                  })}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1125] px-4 py-4 text-white outline-none transition focus:border-cyan-300/50"
                >
                  <option value="">Select buyer type</option>
                  <option value="SMB">SMB</option>
                  <option value="Mid-Market">Mid-Market</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Mixed">Mixed</option>
                </select>
                {errors.buyerType && (
                  <span className="mt-2 block text-sm text-rose-300">
                    {errors.buyerType.message}
                  </span>
                )}
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Segment with most experience *
                </span>
                <select
                  {...register("strongestSegment", {
                    required: "Please select an industry segment.",
                  })}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1125] px-4 py-4 text-white outline-none transition focus:border-cyan-300/50"
                >
                  <option value="">Select segment</option>
                  {[
                    "SaaS",
                    "IT Services",
                    "EdTech",
                    "FinTech",
                    "HRTech",
                    "Recruitment",
                    "Cybersecurity",
                    "Other",
                  ].map((segment) => (
                    <option key={segment} value={segment}>
                      {segment}
                    </option>
                  ))}
                </select>
                {errors.strongestSegment && (
                  <span className="mt-2 block text-sm text-rose-300">
                    {errors.strongestSegment.message}
                  </span>
                )}
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Preferred sales cycle length
                </span>
                <input
                  {...register("salesCycle")}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Example: 1-3 months"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  What deal sizes have you closed?
                </span>
                <input
                  {...register("dealSizes")}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Example: INR 2L - 20L"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Implementation involvement
                </span>
                <textarea
                  {...register("implementation")}
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Describe your involvement after closing a sale, if applicable."
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Industry Experience
                </span>
                <textarea
                  {...register("industryExperience")}
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                  placeholder="Tell us briefly about the industries and products you have sold."
                />
              </label>
            </div>
          </div>
                    <div className="mt-10 border-t border-white/10 pt-10">
            <h4 className="mb-7 text-lg font-semibold">
              Tools, markets and resume
            </h4>

            <div className="space-y-8">
              <div>
                <p className="mb-4 text-sm font-medium text-slate-200">
                  Outbound Experience
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Cold Calling",
                    "Cold Emailing",
                    "LinkedIn Outreach",
                    "Inbound Qualification",
                    "Multi-channel Prospecting",
                  ].map((experience) => (
                    <label
                      key={experience}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 text-sm text-slate-300 transition hover:border-cyan-300/30"
                    >
                      <input
                        type="checkbox"
                        value={experience}
                        {...register("outboundExperience")}
                        className="h-4 w-4 accent-cyan-400"
                      />
                      {experience}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-4 text-sm font-medium text-slate-200">
                  Tools Used
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Salesforce",
                    "HubSpot",
                    "Apollo",
                    "Zoho CRM",
                    "Outreach",
                    "Salesloft",
                    "Other",
                  ].map((tool) => (
                    <label
                      key={tool}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 text-sm text-slate-300 transition hover:border-cyan-300/30"
                    >
                      <input
                        type="checkbox"
                        value={tool}
                        {...register("toolsUsed")}
                        className="h-4 w-4 accent-cyan-400"
                      />
                      {tool}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-4 text-sm font-medium text-slate-200">
                  Target Market Sold To
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {["India", "APAC", "US", "Europe", "Middle East"].map(
                    (market) => (
                      <label
                        key={market}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 text-sm text-slate-300 transition hover:border-cyan-300/30"
                      >
                        <input
                          type="checkbox"
                          value={market}
                          {...register("targetMarkets")}
                          className="h-4 w-4 accent-cyan-400"
                        />
                        {market}
                      </label>
                    ),
                  )}
                </div>
              </div>

              <label className="block">
                <span className="mb-3 block text-sm font-medium text-slate-200">
                  Upload Resume * <span className="text-slate-500">(PDF / DOC / DOCX)</span>
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  {...register("resume", {
                    required: "Please upload your resume.",
                  })}
                  className="w-full rounded-xl border border-dashed border-white/15 bg-white/[0.035] px-4 py-6 text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-300/10 file:px-4 file:py-2 file:font-medium file:text-cyan-200 hover:border-cyan-300/30"
                />
                {errors.resume && (
                  <span className="mt-2 block text-sm text-rose-300">
                    {errors.resume.message}
                  </span>
                )}
              </label>

              <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 text-sm leading-7 text-slate-300">
                <input
                  type="checkbox"
                  {...register("consent", {
                    required: "Your consent is required before submitting.",
                  })}
                  className="mt-1 h-4 w-4 shrink-0 accent-cyan-400"
                />
                <span>
                  I consent to Sellivra securely storing and sharing my profile
                  with relevant hiring companies for referral opportunities.
                </span>
              </label>

              {errors.consent && (
                <span className="block text-sm text-rose-300">
                  {errors.consent.message}
                </span>
              )}
            </div>
          </div>
          <button
            type="submit"
                        disabled={isSubmitting}
            className="glow-button mt-10 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-4 font-semibold transition hover:-translate-y-0.5"
          >
                                  {isSubmitting ? "Submitting..." : "Join Sellivra Network"}
            <ArrowRight className="h-5 w-5" />
          </button>
        </form>
      </div>
    </section>
  );
}