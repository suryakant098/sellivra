"use client";

import { Building2, Send, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type RecruiterFormData = {
  companyName: string;
  hiringManagerName: string;
  workEmail: string;
  roleHiringFor: string;
  numberOfOpenings: string;
  hiringTimeline: string;
  additionalNotes: string;
};

export default function RecruiterForm() {
    const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecruiterFormData>();

  const onSubmit = async (data: RecruiterFormData) => {
    const webhookUrl = process.env.NEXT_PUBLIC_SELLIVRA_WEBHOOK_URL;

    if (!webhookUrl) {
      toast.error("Google Sheets connection is not added yet.");
      return;
    }

    try {
      await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({
          formType: "recruiter",
          submittedAt: new Date().toISOString(),
          ...data,
        }),
      });

      toast.success("Your hiring request has been submitted to Sellivra.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="hire" className="relative px-6 py-24 lg:px-8">
      <div className="absolute left-20 top-40 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="glass-card overflow-hidden rounded-[2rem]">
          <div className="grid lg:grid-cols-[0.46fr_0.54fr]">
            <div className="border-b border-white/10 p-8 sm:p-12 lg:border-b-0 lg:border-r">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                For Employers
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Hiring B2B Inside Sales Talent?
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-400">
                Tell us what you are hiring for. Sellivra can help you discover
                curated sales professionals suited to your business.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  "Profiles aligned to your role requirements",
                  "Talent across remote, hybrid and onsite preferences",
                  "Freshers through experienced sales leaders",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <Sparkles className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                    <p className="text-slate-300">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-10 lg:p-12">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200">
                  <Building2 className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm text-cyan-300">Hiring Request</p>
                  <h3 className="font-semibold">Share your requirements</h3>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block text-sm text-slate-200">
                    Company Name *
                  </span>
                  <input
                    {...register("companyName", {
                      required: "Please enter your company name.",
                    })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                    placeholder="Company name"
                  />
                  {errors.companyName && (
                    <span className="mt-2 block text-sm text-rose-300">
                      {errors.companyName.message}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="mb-3 block text-sm text-slate-200">
                    Hiring Manager Name *
                  </span>
                  <input
                    {...register("hiringManagerName", {
                      required: "Please enter your name.",
                    })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                    placeholder="Your name"
                  />
                  {errors.hiringManagerName && (
                    <span className="mt-2 block text-sm text-rose-300">
                      {errors.hiringManagerName.message}
                    </span>
                  )}
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-3 block text-sm text-slate-200">
                    Work Email *
                  </span>
                  <input
                    type="email"
                    {...register("workEmail", {
                      required: "Please enter your work email.",
                    })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                    placeholder="you@company.com"
                  />
                  {errors.workEmail && (
                    <span className="mt-2 block text-sm text-rose-300">
                      {errors.workEmail.message}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="mb-3 block text-sm text-slate-200">
                    Role Hiring For *
                  </span>
                  <input
                    {...register("roleHiringFor", {
                      required: "Please enter the role.",
                    })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                    placeholder="Example: SDR"
                  />
                  {errors.roleHiringFor && (
                    <span className="mt-2 block text-sm text-rose-300">
                      {errors.roleHiringFor.message}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="mb-3 block text-sm text-slate-200">
                    Number of Openings *
                  </span>
                  <input
                    type="number"
                    min="1"
                    {...register("numberOfOpenings", {
                      required: "Please enter the number of openings.",
                    })}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                    placeholder="1"
                  />
                  {errors.numberOfOpenings && (
                    <span className="mt-2 block text-sm text-rose-300">
                      {errors.numberOfOpenings.message}
                    </span>
                  )}
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-3 block text-sm text-slate-200">
                    Hiring Timeline *
                  </span>
                  <select
                    {...register("hiringTimeline", {
                      required: "Please choose your hiring timeline.",
                    })}
                    className="w-full rounded-xl border border-white/10 bg-[#0b1125] px-4 py-4 text-white outline-none transition focus:border-cyan-300/50"
                  >
                    <option value="">Select timeline</option>
                    <option value="Immediately">Immediately</option>
                    <option value="Within 30 days">Within 30 days</option>
                    <option value="Within 60 days">Within 60 days</option>
                    <option value="Exploring options">Exploring options</option>
                  </select>
                  {errors.hiringTimeline && (
                    <span className="mt-2 block text-sm text-rose-300">
                      {errors.hiringTimeline.message}
                    </span>
                  )}
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-3 block text-sm text-slate-200">
                    Additional Notes
                  </span>
                  <textarea
                    {...register("additionalNotes")}
                    rows={4}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/50"
                    placeholder="Tell us about experience, location or target market preferences."
                  />
                </label>
              </div>

              <button
                type="submit"
                                disabled={isSubmitting}
                className="glow-button mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-4 font-semibold transition hover:-translate-y-0.5"
              >
                                {isSubmitting ? "Submitting..." : "Request Talent Profiles"}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}