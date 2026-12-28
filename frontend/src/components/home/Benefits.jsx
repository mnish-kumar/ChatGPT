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

function BenefitsIllustration() {
  return (
    <motion.svg
      viewBox="0 0 520 360"
      role="img"
      aria-label="AI career tools working together"
      className="mx-auto h-auto w-full max-w-[480px]"
      initial={{ opacity: 0, x: 18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <g fill="none" stroke="#172033" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="260" cy="180" rx="206" ry="112" strokeWidth="1.5" />
        <path d="M54 170C14 238 120 318 296 308" strokeWidth="1.5" />
        <path d="M466 212c34 28 17 62-42 76" strokeWidth="1.5" />
      </g>

      <circle cx="55" cy="170" r="9" fill="#E5E1DA" />
      <circle cx="96" cy="274" r="10" fill="#747AF8" />
      <circle cx="302" cy="104" r="10" fill="#747AF8" />
      <circle cx="467" cy="103" r="9" fill="#E5E1DA" />
      <circle cx="422" cy="288" r="9" fill="#E5E1DA" />

      <g transform="translate(105 48) rotate(-8 70 65)">
        <rect width="112" height="130" rx="14" fill="#F4F7FC" stroke="#E0E6F2" />
        <path d="M28 42h54M28 64h54M28 86h38" stroke="#172033" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g transform="translate(126 238) rotate(10 70 65)">
        <rect width="112" height="130" rx="14" fill="#F4F7FC" stroke="#E0E6F2" />
        <path d="M28 42h54M28 64h54M28 86h38" stroke="#172033" strokeWidth="8" strokeLinecap="round" />
      </g>

      <g transform="translate(211 150)">
        <g fill="none" stroke="#172033" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 19c-15 0-24 8-24 20 0 9 5 15 13 17-10 3-16 11-15 21 1 12 11 20 24 19" />
          <path d="M38 19c7-8 20-7 26 2 6 9 3 21-5 27M36 48c-8 2-13 9-13 18M36 96c-9 8-21 5-27-3-6-9-3-20 5-26M36 96c8-8 21-7 28 1" />
          <path d="M62 21c15 0 24 8 24 20 0 9-5 15-13 17 10 3 16 11 15 21-1 12-11 20-24 19" />
          <path d="M64 48c8 2 13 9 13 18M64 96c9 8 21 5 27-3 6-9 3-20-5-26M64 96c-8-8-21-7-28 1" />
          <path d="M38 48h26M36 66h28M36 96h28" />
        </g>
      </g>

      <g transform="translate(196 266)">
        <rect width="130" height="44" rx="6" fill="#F8FAFE" />
        <g fill="#747AF8">
          <rect x="8" y="8" width="18" height="5" rx="1" />
          <rect x="31" y="8" width="8" height="5" rx="1" />
          <rect x="44" y="8" width="18" height="5" rx="1" />
          <rect x="67" y="8" width="34" height="5" rx="1" />
          <rect x="106" y="8" width="10" height="5" rx="1" />
          <rect x="8" y="19" width="9" height="5" rx="1" />
          <rect x="22" y="19" width="24" height="5" rx="1" />
          <rect x="51" y="19" width="10" height="5" rx="1" />
          <rect x="66" y="19" width="34" height="5" rx="1" />
          <rect x="105" y="19" width="10" height="5" rx="1" />
          <rect x="8" y="30" width="22" height="5" rx="1" />
          <rect x="35" y="30" width="55" height="5" rx="1" />
          <rect x="95" y="30" width="20" height="5" rx="1" />
        </g>
      </g>

      <g transform="translate(395 126) rotate(7 60 60)">
        <rect width="100" height="100" rx="14" fill="#747AF8" />
        <polygon
          points="50,17 78,33 78,67 50,83 22,67 22,33"
          fill="#FFFFFF"
          stroke="#172033"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g stroke="#747AF8" strokeWidth="3" strokeLinecap="round">
          <path d="M50 30v40M38 36v28M62 36v28" />
        </g>
        <g fill="#747AF8">
          <circle cx="38" cy="47" r="3" />
          <circle cx="50" cy="55" r="3" />
          <circle cx="62" cy="43" r="3" />
        </g>
      </g>
    </motion.svg>
  );
}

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
      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)]">
        <div className="mx-auto max-w-xl text-center md:mx-0 md:text-left">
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
            Why Choose JarviSync?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base"
          >
            A smarter, simpler way to prepare, improve, and move forward in your career.
          </motion.p>
        </div>
        <div className="relative mx-auto w-full max-w-[500px] md:justify-self-end">
          <BenefitsIllustration />
        </div>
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
                  className="font-['Funnel_Display'] text-2xl leading-none text-slate-950 transition-colors duration-300 group-hover:text-slate-950 md:text-slate-900/10"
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
