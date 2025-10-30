import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Stars } from "lucide-react";
import AnimatedRainbow from "./ui/AnimatedRainbow";

/**
 * Kids‑friendly, polished HeroSection.jsx
 * — Pastel gradient, floating clouds/balloons, accessible, responsive
 * — Minimal props so you can reuse it across pages
 * — Works with TailwindCSS + Framer Motion + React Router
 *
 * Assets used (replace with your own):
 *   /images/aval-kid.png      – main hero illustration
 *   /images/aval-robot.png    – decorative robot (optional)
 */

const variants = {
  fadeUp: {
    initial: { opacity: 0, y: 16 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 110, damping: 16 },
    },
  },
};

const floatY = (distance = 10, duration = 5, delay = 0) => ({
  initial: { y: 0 },
  animate: {
    y: [0, -distance, 0],
    transition: { repeat: Infinity, duration, delay, ease: "easeInOut" },
  },
});

const floatX = (distance = 12, duration = 9, delay = 0) => ({
  initial: { x: 0 },
  animate: {
    x: [0, distance, 0],
    transition: { repeat: Infinity, duration, delay, ease: "easeInOut" },
  },
});

const Badge = ({ children }) => (
  <motion.span
    className="inline-flex items-center gap-2 rounded-full bg-pink-100/90 text-pink-700 px-3 py-1 text-xs md:text-sm font-semibold ring-1 ring-pink-200/80"
    initial={{ opacity: 0, scale: 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
  >
    <motion.span
      className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-pink-500 text-white"
      animate={{ rotate: [0, 15, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    >
      <Stars className="w-3 h-3" />
    </motion.span>
    {children}
  </motion.span>
);

const Stat = ({ value, label }) => (
  <div className="rounded-2xl bg-white/90 backdrop-blur shadow-md px-4 py-3 text-center border border-white/60">
    <div className="text-2xl md:text-3xl font-extrabold text-slate-800">
      {value}
    </div>
    <div className="text-xs md:text-sm text-slate-600">{label}</div>
  </div>
);

const Cloud = ({ className, delay = 0 }) => (
  <motion.svg
    viewBox="0 0 120 60"
    className={className}
    {...floatX(40, 5, delay)}
    fill="none"
    aria-hidden
  >
    <defs>
      <filter id="soft" x="0%" y="0%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="1.1" />
      </filter>
    </defs>
    <g filter="url(#soft)">
      <path
        d="M20 40c0-8 6-14 14-14 2 0 4 .4 6 1.2C43 18 52 12 62 12c12 0 22 8 24 19 1-.2 2-.2 3-.2 9 0 17 7 17 16H20z"
        fill="white"
      />
    </g>
  </motion.svg>
);

const Balloon = ({ className, delay = 0 }) => (
  <motion.div className={className} {...floatY(12, 6, delay)} aria-hidden>
    <svg viewBox="0 0 60 120" className="w-full h-full">
      <defs>
        <linearGradient id="bgrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#fda4af" />
        </linearGradient>
      </defs>
      <ellipse cx="30" cy="35" rx="22" ry="28" fill="url(#bgrad)" />
      <path d="M30 62c-4 6-5 10-5 10h10s-1-4-5-10z" fill="#fb7185" />
      <path
        d="M30 72c0 16 8 20 8 38"
        stroke="#fb7185"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  </motion.div>
);


const HeroSection = ({
  schoolName = "Aval Foundation",
  headline = "A Brighter Future For All.",
  subcopy = (
    <>
      At <span className="font-semibold">Aval Foundation</span>, we blend joyful
      learning with future‑ready skills—STEM, arts, languages, and character
      building—so every child grows confident, creative, and kind.
    </>
  ),
  primaryCta = { to: "/admissions", label: "Enroll for 2025" },
  secondaryCta = { to: "/contact-us", label: "Contact Us" },
  showStats = true,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative  w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-50 via-indigo-50 to-amber-50" />
      <div className="absolute -z-10 blur-3xl w-[60vw] h-[60vw] bg-pink-200/50 rounded-full -top-40 -left-20" />
      <div className="absolute -z-10 blur-3xl w-[50vw] h-[50vw] bg-indigo-200/40 rounded-full -bottom-32 -right-24" />

      {/* Decorative clouds/balloons (hidden on motion‑reduced) */}
      {!prefersReducedMotion && (
        <>
          <Cloud
            className="absolute top-10 left-2 w-40 opacity-80"
            delay={0.2}
          />
          <Cloud
            className="absolute top-24 right-10 w-40 opacity-70"
            delay={0.6}
          />
          <Cloud
            className="absolute bottom-10 left-24 w-24 opacity-70"
            delay={0.9}
          />
          <Balloon className="absolute left-8 top-36 w-10" delay={0.1} />
          <Balloon className="absolute right-8 top-16 w-12" delay={0.5} />
        </>
      )}

      <div className="mx-auto max-w-7xl px-6 md:px-8 py-12 md:py-20 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        {/* Left: Copy */}
        <div className="relative z-10">
          <Badge>{schoolName}</Badge>

          <motion.h1
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900"
            variants={variants.fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.4 }}
          >
            {headline}
          </motion.h1>

          <motion.p
            className="mt-4 text-slate-700 text-base md:text-lg max-w-2xl font-semibold"
            variants={variants.fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.05 }}
          >
            {subcopy}
          </motion.p>

          <motion.div
            className="mt-6 flex flex-col sm:flex-row gap-3"
            variants={variants.fadeUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.1 }}
          >
            <span
              to={primaryCta.to}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pink-500 text-white px-5 py-3 font-semibold shadow-lg shadow-pink-500/20 hover:shadow-pink-500/30 hover:bg-pink-600 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
              aria-label={`${primaryCta.label} – ${schoolName}`}
            >
              {primaryCta.label} <ArrowRight className="w-4 h-4" />
            </span>
            <Link
              to={"contact-us"}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-slate-800 px-5 py-3 font-semibold ring-1 ring-slate-200 hover:bg-slate-50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              aria-label={`${secondaryCta.label} – ${schoolName}`}
            >
              {secondaryCta.label} <Play className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Right: Illustration */}
        <div className="relative order-first md:order-last">
          <div className="aspect-[4/3] md:aspect-[5/4] w-full rounded-[2rem] bg-white/70 ring-1 ring-white/60 shadow-xl overflow-hidden">
            <img
              src="/images/aval-kid.png"
              alt="Smiling child playing — joyful learning at the school"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Robot & rainbow accents */}
        </div>
        <div className="hidden  md:block absolute bottom-0 right-0   opacity-90">
          <AnimatedRainbow  size={150} speed={0.4 } thickness={4}  />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
