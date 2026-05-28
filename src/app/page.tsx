import CandidateForm from "@/components/CandidateForm";
import RecruiterForm from "@/components/RecruiterForm";
import Reveal from "@/components/Reveal";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronDown,
  Clock3,
  GraduationCap,
  Handshake,
  Laptop,
  Lock,
  MapPin,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-xl font-bold shadow-lg shadow-violet-500/30">
              S
            </span>
            <span className="text-xl font-bold tracking-tight">Sellivra</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#how-it-works">
              How it Works
            </a>
            <a className="transition hover:text-white" href="#roles">
              Roles
            </a>
            <a className="transition hover:text-white" href="#candidates">
              For Candidates
            </a>
            <a className="transition hover:text-white" href="#hire">
              Hire Talent
            </a>
          </div>

          <a
            href="#apply"
            className="rounded-full border border-cyan-300/25 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:border-cyan-300/60 hover:bg-white/10"
          >
            Join Network
          </a>
        </nav>
      </header>

      <section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-32 lg:px-8">
        <div className="absolute left-1/2 top-32 -z-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-0 top-52 -z-10 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.04fr_0.96fr]">
          <Reveal>
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-sm text-cyan-200">
                <ShieldCheck className="h-4 w-4" />
                Curated referrals for B2B sales professionals
              </div>

              <h1 className="gradient-text max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                India&apos;s Curated B2B Inside Sales Talent Network
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                Helping freshers and experienced inside sales professionals get
                discovered by fast-growing companies.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#apply"
                  className="glow-button flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 px-7 py-4 font-semibold transition hover:-translate-y-0.5"
                >
                  Join Talent Network
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#hire"
                  className="flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 font-semibold transition hover:bg-white/10"
                >
                  Hire Sales Talent
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-cyan-300" />
                  Remote, hybrid & onsite
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-cyan-300" />
                  Freshers welcome
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative hidden lg:block">
              <div className="glass-card relative rounded-[2rem] p-6 shadow-2xl shadow-violet-950/60">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Talent Match Dashboard
                    </p>
                    <p className="mt-1 text-2xl font-semibold">
                      Curated Pipeline
                    </p>
                  </div>
                  <div className="rounded-full bg-emerald-400/10 px-3 py-2 text-sm text-emerald-300">
                    Live
                  </div>
                </div>

                <div className="mb-6 grid grid-cols-3 gap-3">
                  {[
                    ["Profiles", "248"],
                    ["Matched", "64"],
                    ["Referred", "31"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-white/[0.04] p-4"
                    >
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-2 text-2xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  {[
                    ["SDR - SaaS", "Remote", "94%"],
                    ["Account Executive", "Bengaluru", "89%"],
                    ["Sales Manager", "Hybrid", "86%"],
                  ].map(([role, location, score]) => (
                    <div
                      key={role}
                      className="flex items-center justify-between rounded-2xl border border-white/[0.06] bg-white/[0.035] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                          <BriefcaseBusiness className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-medium">{role}</p>
                          <p className="text-xs text-slate-400">{location}</p>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-cyan-300">
                        {score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card absolute -left-10 top-32 rounded-2xl px-4 py-3 shadow-xl">
                <p className="text-xs text-slate-400">New referral</p>
                <p className="mt-1 text-sm font-semibold text-cyan-200">
                  Hiring manager matched
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="how-it-works" className="relative px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                How Sellivra Works
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                From profile to referral in three simple steps
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                Join a trusted talent network built to connect sales
                professionals with relevant hiring teams.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Apply",
                description: "Submit your profile and resume securely.",
                icon: Users,
              },
              {
                number: "02",
                title: "Get Curated",
                description:
                  "Your experience is reviewed and matched to suitable roles.",
                icon: ShieldCheck,
              },
              {
                number: "03",
                title: "Get Referred",
                description:
                  "Qualified candidates are shared directly with hiring teams.",
                icon: BriefcaseBusiness,
              },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.title} delay={index * 0.08}>
                  <div className="glass-card group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/30">
                    <div className="absolute right-5 top-4 text-5xl font-bold text-white/[0.04]">
                      {step.number}
                    </div>

                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-cyan-200 transition group-hover:scale-110">
                      <Icon className="h-7 w-7" />
                    </div>

                    <p className="mb-3 text-sm font-medium text-cyan-300">
                      Step {step.number}
                    </p>
                    <h3 className="text-2xl font-semibold">{step.title}</h3>
                    <p className="mt-4 leading-7 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="candidates" className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="grid items-end gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                  For Candidates
                </p>
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                  Why candidates choose Sellivra
                </h2>
              </div>

              <p className="max-w-xl text-lg leading-8 text-slate-400 lg:justify-self-end">
                Built for ambitious inside sales professionals who want relevant
                opportunities, trusted introductions, and a smoother path to
                growing companies.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Direct Hiring Manager Referrals",
                description:
                  "Qualified profiles can be introduced directly to relevant hiring teams.",
                icon: Handshake,
              },
              {
                title: "Curated Opportunities",
                description:
                  "Get considered for roles aligned with your sales background and goals.",
                icon: ShieldCheck,
              },
              {
                title: "Faster Interview Access",
                description:
                  "Reduce time spent searching with focused referrals to growing companies.",
                icon: Clock3,
              },
              {
                title: "Flexible Work Modes",
                description:
                  "Explore remote, hybrid, and onsite inside sales opportunities.",
                icon: Laptop,
              },
              {
                title: "Freshers Welcome",
                description:
                  "Early-career professionals can join and be considered for suitable roles.",
                icon: GraduationCap,
              },
              {
                title: "Confidential Profile Handling",
                description:
                  "Your information is shared only for relevant referral opportunities.",
                icon: Lock,
              },
            ].map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <Reveal key={benefit.title} delay={index * 0.04}>
                  <div className="glass-card rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30">
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] text-cyan-200">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold">{benefit.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="roles" className="relative px-6 py-24 lg:px-8">
        <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Roles We Support
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Sales careers across every growth stage
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                From first sales roles to leadership positions, Sellivra helps
                connect talent with B2B hiring opportunities across India.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "SDR",
              "BDR",
              "Inside Sales Executive",
              "Business Development Executive",
              "Account Executive",
              "Account Manager",
              "Customer Success",
              "Sales Operations",
              "RevOps",
              "Sales Leadership",
            ].map((role, index) => (
              <Reveal key={role} delay={index * 0.03}>
                <div className="glass-card group flex h-[172px] flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30">
                  <div className="mb-7 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-200 transition group-hover:bg-cyan-300/10 group-hover:text-cyan-200">
                    <BriefcaseBusiness className="h-5 w-5" />
                  </div>

                  <p className="font-medium leading-6 text-slate-100">
                    {role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CandidateForm />

      <RecruiterForm />

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Candidate Stories
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Built for trust, speed and better matches
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "Sellivra helped me position my sales experience clearly and get considered for relevant SaaS roles faster.",
                name: "Inside Sales Candidate",
                role: "SDR, Bengaluru",
              },
              {
                quote:
                  "The process felt focused and professional. I liked that my profile was shared only for relevant opportunities.",
                name: "Experienced Seller",
                role: "Account Executive, Mumbai",
              },
              {
                quote:
                  "As a fresher, I wanted a cleaner path to companies hiring for sales roles. Sellivra made the process feel simple.",
                name: "Fresher Candidate",
                role: "BDR, Delhi NCR",
              },
            ].map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.08}>
                <div className="glass-card rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30">
                  <Quote className="mb-6 h-8 w-8 text-cyan-300" />
                  <p className="leading-7 text-slate-300">
                    &quot;{testimonial.quote}&quot;
                  </p>
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.36fr_0.64fr]">
          <Reveal>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                FAQ
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Questions candidates usually ask
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-400">
                Clear answers before you share your profile with Sellivra.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              {
                question: "Is Sellivra free for candidates?",
                answer:
                  "Yes. Candidates can submit their profile to the Sellivra talent network without paying a fee.",
              },
              {
                question: "How are profiles reviewed?",
                answer:
                  "Sellivra reviews candidate details, sales background, preferred roles, work mode, and resume before identifying relevant referral opportunities.",
              },
              {
                question: "Do you guarantee interviews?",
                answer:
                  "No. Sellivra does not guarantee interviews or job offers. The platform helps qualified candidates get discovered and referred where there is a suitable match.",
              },
              {
                question: "How is my data handled?",
                answer:
                  "Your profile and resume are stored securely and shared only with relevant hiring companies for referral opportunities, based on your consent.",
              },
              {
                question: "Who can apply?",
                answer:
                  "Freshers, SDRs, BDRs, inside sales executives, account executives, account managers, customer success professionals, RevOps professionals, and sales leaders can apply.",
              },
            ].map((item, index) => (
              <Reveal key={item.question} delay={index * 0.04}>
                <details className="glass-card group rounded-2xl p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold">
                    {item.question}
                    <ChevronDown className="h-5 w-5 shrink-0 text-cyan-300 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 leading-7 text-slate-400">
                    {item.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <a
        href="#apply"
        className="glow-button fixed bottom-8 right-8 z-[999] rounded-full bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-4 text-sm font-semibold text-white shadow-2xl transition hover:-translate-y-1"
      >
        Apply Now
      </a>

      <footer className="border-t border-white/10 px-6 py-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-xl font-bold shadow-lg shadow-violet-500/30">
                S
              </span>
              <span className="text-xl font-bold tracking-tight">Sellivra</span>
            </a>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
              India&apos;s curated B2B inside sales talent network for ambitious
              sales professionals and fast-growing hiring teams.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <a className="transition hover:text-white" href="#">
              About
            </a>
            <a className="transition hover:text-white" href="#apply">
              Candidate Network
            </a>
            <a className="transition hover:text-white" href="#hire">
              Hire Talent
            </a>
            <a className="transition hover:text-white" href="/privacy-policy">
              Privacy Policy
            </a>
            <a className="transition hover:text-white" href="/terms-of-use">
              Terms of Use
            </a>
            <a
              className="transition hover:text-white"
              href="mailto:hello@sellivra.com"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-600">
          © 2026 Sellivra. All rights reserved.
        </div>
      </footer>
    </main>
  );
}