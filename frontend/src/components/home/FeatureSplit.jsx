import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  ClipboardList,
  Code2,
  Copy,
  Crown,
  FileCheck2,
  FileScan,
  Mail,
  Map,
  MessageSquareText,
  Pencil,
  Search,
  Target,
} from "lucide-react";
import MotionSection, { fadeUp, stagger } from "./MotionSection";

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const careerFeatures = [
  { label: "AI-powered career chat", icon: MessageSquareText },
  { label: "Interview preparation", icon: Brain },
  { label: "Technical Q&A", icon: Code2 },
  { label: "Chat rooms", icon: MessageSquareText },
];

const emailFeatures = [
  { label: "Pick your job role", icon: BriefcaseBusiness },
  { label: "Add job details", icon: ClipboardList },
  { label: "Edit before sending", icon: Pencil },
  { label: "One-click copy", icon: Copy },
];

const resumeFeatures = [
  { label: "ATS match score with full breakdown", icon: Target },
  { label: "Missing skills and keywords", icon: Search },
  { label: "Resume formatting check", icon: FileCheck2 },
  { label: "Technical interview questions", icon: Code2 },
  { label: "Behavioral interview questions", icon: Brain },
  { label: "Personal preparation roadmap", icon: Map },
  { label: "Docs and videos for weak areas", icon: BookOpen },
  { label: "Job suggestions (score 70+)", icon: BriefcaseBusiness },
];

function FeatureList({
  features,
  className = "",
  textClassName = "text-xs sm:text-sm",
}) {
  return (
    <ul className={`space-y-1.5 ${className}`}>
      {features.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className={`flex items-center gap-2 leading-5 text-slate-700 ${textClassName}`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#89A8B2]/15 text-[#557985]">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

function FeatureAction({ to, children }) {
  return (
    <Link
      to={to}
      className="group mt-auto inline-flex w-fit items-center gap-3 rounded-xl bg-[#89A8B2] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#7899a4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#557985] sm:text-sm"
    >
      {children}
      <ArrowRight
        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

export default function FeatureSplit() {
  return (
    <MotionSection
      id="features"
      className="mx-auto max-w-6xl scroll-mt-0 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          variants={fadeUp}
          className="text-balance text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl lg:text-3xl"
        >
          Everything You Need to Build Your Career
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
        >
          Smart AI tools to improve your resume, prepare for interviews, and
          connect with recruiters.
        </motion.p>
      </div>

      <motion.div
        variants={stagger(0.14, 0.05)}
        className="mt-6 grid gap-3 md:grid-cols-2 md:grid-rows-[repeat(2,minmax(185px,1fr))]"
      >
        <motion.article
          variants={item}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex flex-col rounded-2xl border border-white/70 bg-white/55 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl md:col-start-1 md:row-start-1"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5E1DA]/70 px-3 py-1 text-xs font-semibold text-slate-800">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                Free
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 sm:text-xl">
                AI Career Assistant
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Get instant career guidance anytime.
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#89A8B2]/15 text-[#557985]">
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <FeatureList features={careerFeatures} className="my-3" />
          <FeatureAction to="/register">Start chat</FeatureAction>
        </motion.article>

        <motion.article
          variants={item}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex flex-col rounded-2xl border border-white/70 bg-white/55 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl md:col-start-1 md:row-start-2"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5E1DA]/70 px-3 py-1 text-xs font-semibold text-slate-800">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                Free
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 sm:text-xl">
                AI Job Email Writer
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Write a job email to HR in seconds.
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#89A8B2]/15 text-[#557985]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <FeatureList features={emailFeatures} className="my-3" />
          <FeatureAction to="/register">Write email</FeatureAction>
        </motion.article>

        <motion.article
          variants={item}
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
            mass: 0.6,
          }}
          className="group relative isolate flex transform-gpu flex-col overflow-hidden rounded-2xl border border-[#EBDDB8]/80 bg-linear-to-br from-[#F1F0E8] via-[#EBDDB8] to-[#E5E1DA] p-4 shadow-xl shadow-[#89754a]/15 transition-[border-color,box-shadow] duration-200 ease-out will-change-transform hover:border-[#c5ad70] hover:shadow-2xl hover:shadow-[#89754a]/25 md:col-start-2 md:row-span-2 md:row-start-1"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 z-0 h-40 w-40 rounded-full bg-[#fff9e8]/70 blur-3xl transition-transform duration-200 group-hover:scale-125"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 z-0 h-40 w-40 rounded-full bg-[#d5d2c8]/70 blur-3xl transition-transform duration-200 group-hover:scale-125"
          />
          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-[#fff9e8]/80 px-3 py-1 text-xs font-semibold text-[#5b4b27] shadow-sm backdrop-blur">
                  <Crown className="h-4 w-4" aria-hidden="true" />
                  Premium
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900 sm:text-xl">
                  AI Resume Analyzer
                </h3>
                <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-800 sm:text-sm">
                  See how well your resume matches a job.
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/70 bg-[#fff9e8]/65 text-[#6b5b36] shadow-sm backdrop-blur">
                <FileScan className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <FeatureList
              features={resumeFeatures}
              className="flex flex-col gap-2 my-4"
              textClassName="text-sm md:text-base xl:text-lg"
            />
            <div className="mt-auto">
              <FeatureAction to="/register">Analyze resume</FeatureAction>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </MotionSection>
  );
}
