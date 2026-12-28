import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  MessageSquareText,
  ScanSearch,
  Sparkles,
  Upload,
} from "lucide-react";
import MotionSection, { stagger } from "./MotionSection";

const step = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      eyebrow: "Choose",
      title: "Pick your career tool",
      body: "Start a career chat, prepare a job email, or analyze your resume for a specific role.",
      icon: BriefcaseBusiness,
      accent: "bg-[#557985]",
      details: [
        { icon: MessageSquareText, label: "Career chat" },
        { icon: FileText, label: "Job email" },
        { icon: ScanSearch, label: "Resume analysis" },
      ],
    },
    {
      number: "02",
      eyebrow: "Add details",
      title: "Share the right context",
      body: "Add your role, job description, or resume so every recommendation is specific and useful.",
      icon: Upload,
      accent: "bg-[#728f98]",
      details: [
        { icon: BriefcaseBusiness, label: "Target role" },
        { icon: FileText, label: "Job description" },
        { icon: Upload, label: "Resume PDF" },
      ],
    },
    {
      number: "03",
      eyebrow: "Take action",
      title: "Get a clear next step",
      body: "Receive tailored feedback, practical improvements, interview questions, and your preparation roadmap.",
      icon: Sparkles,
      accent: "bg-[#9b8660]",
      details: [
        { icon: ScanSearch, label: "ATS breakdown" },
        { icon: FileText, label: "Improvement plan" },
        { icon: MessageSquareText, label: "Interview prep" },
      ],
    },
  ];

  return (
    <MotionSection
      id="how-it-works"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#557985]">
          Simple by design
        </p>
        <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          From career question to clear action
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
          One focused workflow. Three simple steps. Everything you need to move
          your career forward with confidence.
        </p>
      </div>

      <motion.div
        variants={stagger(0.14, 0.06)}
        className="relative mt-9 grid gap-4 lg:grid-cols-3"
      >
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              variants={step}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/45 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:p-6"
            >
              <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm ${s.accent}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-['Funnel_Display'] text-4xl leading-none text-slate-900/10">
                  {s.number}
                </span>
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#557985]">
                {s.eyebrow}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{s.body}</p>

              <div className="mt-auto pt-5">
                <div className="grid grid-cols-3 gap-2">
                  {s.details.map(({ icon: DetailIcon, label }) => (
                    <div
                      key={label}
                      className="flex min-h-16 flex-col items-center justify-center rounded-xl border border-white/80 bg-white/55 px-2 text-center shadow-sm"
                    >
                      <DetailIcon className="h-4 w-4 text-[#557985]" aria-hidden="true" />
                      <span className="mt-1.5 text-[10px] font-semibold leading-tight text-slate-700">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute right-[-17px] top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-[#F1F0E8] shadow-sm lg:flex"
                >
                  <ArrowRight className="h-4 w-4 text-[#557985]" />
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        variants={step}
        className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/70 bg-[#89A8B2]/12 px-5 py-4 sm:flex-row"
      >
        <p className="text-sm font-medium text-slate-800">
          Ready to turn your next career move into a plan?
        </p>
        <Link
          to="/register"
          className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#557985] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#476f7b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#557985]"
        >
          Get started
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </motion.div>
    </MotionSection>
  );
}
