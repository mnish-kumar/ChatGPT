import { motion } from "framer-motion";
import {
  Brain,
  Gauge,
  Lock,
  Target,
  Zap,
  Sparkles,
} from "lucide-react";
import MotionSection, { fadeUp, stagger } from "./MotionSection";

const card = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Benefits() {
  const benefits = [
    {
      title: "Know what to improve",
      body: "Turn unclear goals into practical steps for the role you want.",
      icon: Target,
    },
    {
      title: "Improve faster",
      body: "Get focused feedback and refine your resume or answers quickly.",
      icon: Zap,
    },
    {
      title: "Prepare with confidence",
      body: "Practice role-specific interview questions before the real meeting.",
      icon: Brain,
    },
    {
      title: "Use one simple workspace",
      body: "Keep career guidance, resume insights, and email tools in one place.",
      icon: Sparkles,
    },
    {
      title: "Save time every day",
      body: "Move from questions to useful answers without long manual research.",
      icon: Gauge,
    },
    {
      title: "Keep your progress private",
      body: "Use a focused environment where your career details stay in your account.",
      icon: Lock,
    },
  ];

  return (
    <MotionSection
      id="benefits"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-3xl text-center sm:text-center">
        <motion.p
          variants={fadeUp}
          className="text-xs font-semibold uppercase tracking-[0.22em] text-[#557985]"
        >
          Built for your next step
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-3 text-balance text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
        >
          Why Choose JarviSync ?
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base"
        >
          A smarter, simpler way to prepare, improve, and move forward in your career.
        </motion.p>
      </div>

      <motion.div
        variants={stagger(0.12, 0.06)}
        className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {benefits.map((b, index) => {
          const Icon = b.icon;
          return (
            <motion.div
              key={b.title}
              variants={card}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="group min-h-44 rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors duration-300 hover:border-[#557985]/35 hover:bg-white/65"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#89A8B2]/15 text-[#557985] transition-all duration-300 group-hover:bg-[#557985] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span
                  aria-hidden="true"
                  className="font-['Funnel_Display'] text-2xl leading-none text-slate-900/10 transition-colors duration-300 group-hover:text-slate-950"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {b.body}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </MotionSection>
  );
}
