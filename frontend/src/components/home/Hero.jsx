import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, FileSearch2, Mail, MessagesSquare } from "lucide-react";
import "@fontsource/funnel-display/400.css";

const easeOut = [0.16, 1, 0.3, 1];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-br from-[#B3C8CF]/55 via-[#F1F0E8] to-[#89A8B2]/35" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#89A8B2]/45 blur-3xl" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-[#B3C8CF]/55 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[#E5E1DA]/70 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: easeOut }}
          className="mx-auto max-w-4xl"
        >
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/35 px-3 py-1 text-xs font-medium text-slate-800 shadow-sm backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-slate-700" />
            Your AI Career Companion...
          </div>

          <h1 className="mt-4 text-center text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[1.1] tracking-tight text-slate-900">
            Your Career Journey
            <span className="block">
              <span className="relative mr-3 inline-block border border-[#8aa8b2] bg-[#8aa8b2]/10 px-2 font-['Funnel_Display'] font-normal tracking-normal text-[#8aa8b2]">
                Smarter
                {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((corner) => (
                  <span
                    key={corner}
                    aria-hidden="true"
                    className={`absolute h-2 w-2 border border-[#8aa8b2] bg-white ${corner}`}
                  />
                ))}
              </span>
              with AI.
            </span>
          </h1>

          <p className="mt-2 text-center text-sm font-medium text-slate-900 sm:text-xs">
            From Resume to Recruiter, We've Got You Covered
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
            className="mt-9 flex flex-col gap-7 sm:flex-row sm:justify-center"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/register"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#89A8B2] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/5 transition-colors hover:text-slate-900 sm:w-auto"
              >
                AI Career Chat
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                <span className="ml-1 rounded-full bg-white/20 hover:group-hover:bg-white/60 px-2 py-0.5 text-[10px] font-semibold">Free</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/register"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#89A8B2] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/5 transition-colors hover:text-slate-900 sm:w-auto"
              >
                Write to HR
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold">Free</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/60 bg-white/40 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-black/5 backdrop-blur-xl transition-colors hover:bg-[#EBDDB8] sm:w-auto"
              >
                Analyze Resume
                <span className="ml-1 rounded-full bg-[#E5E1DA]/70 px-2 py-0.5 text-[10px] font-semibold text-slate-800">
                  Premium
                </span>
              </Link>
            </motion.div>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-3">
            {[
              { k: "Smart Resume Analysis", v: "Discover your resume score, missing skills and ways to improve.", icon: FileSearch2 },
              { k: "AI Job Email Writer", v: "Create personalized job emails in seconds.", icon: Mail },
              { k: "AI Career Assistant", v: "Get career guidance, clear your doubts and prepare for interviews.", icon: MessagesSquare },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-white/50 bg-white/30 px-4 py-3 text-left shadow-sm backdrop-blur-xl"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <item.icon className="h-4 w-4 shrink-0 text-slate-700" />
                  <span>{item.k}</span>
                </div>
                <div className="mt-1 text-xs leading-relaxed text-slate-700">{item.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}