// KidsActivites.jsx
import React from "react";
import { motion } from "framer-motion";

// images (your theme)
import mainImg from "../../public/images/kidMainImg.png";
import kidImge_1 from "../../public/images/kidImge_1.png";
import kidImge_2 from "../../public/images/kidImge_2.png";
import kidImge_3 from "../../public/images/kidImge_3.png";
import kidImge_4 from "../../public/images/kidImge_4.png";
import kidImge_5 from "../../public/images/kidImge_5.png";
import kidImge_6 from "../../public/images/kidImge_6.png";
import kidImge_7 from "../../public/images/kidImge_7.png";

/**
 * KidsActivites — center polaroid + left/right feature rows (reference-style)
 * - Theme fonts: font-display / font-body / font-cursive
 * - On-scroll reveal, hover lift, icon pulse
 * - Badges use your PNG icons inside a dashed circular ring
 * - Center image shown as a Polaroid (frame + shine + float)
 */

// ---------- Motion helpers ----------
const spring = { type: "spring", stiffness: 180, damping: 18, mass: 0.7 };
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.45 },
  transition: { ...spring, delay },
});

// ---------- Defaults ----------
const DEFAULT_CENTER_IMG = mainImg;

const DEFAULT_LEFT = [
  {
    title: "Creative Activites",
    text: "Creative activities help children develop comprehensively—intelligence, help children.",
    // Use text-* for ring color, bg-* for fill
    color: "bg-lime-200 text-lime-600",
    icon: kidImge_2,
  },
  {
    title: "Sport Activites",
    text: "Movement & teamwork games build strength, balance, and confidence.",
    color: "bg-rose-200 text-rose-600",
    icon: kidImge_7,
  },
];

const DEFAULT_RIGHT = [
  {
    title: "Table/Floor Toys",
    text: "Hands-on puzzles and blocks support focus, logic, and fine motor skills.",
    color: "bg-sky-200 text-sky-600",
    icon: kidImge_1,
  },
  {
    title: "Water Games",
    text: "Safe splash play for sensory growth and early science exploration.",
    color: "bg-amber-200 text-amber-600",
    icon: kidImge_6,
  },
];

// ---------- Subcomponents ----------
function KickerTitle({ kicker = "Things for Kids", title = "Kids Activites" }) {
  return (
    <div className="text-center">
      <motion.p
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35 }}
        className="uppercase text-pink-500 font-cursive tracking-[0.18em] text-sm md:text-base"
      >
        {kicker}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 8, letterSpacing: "-0.01em", scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, letterSpacing: "-0.03em", scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={spring}
        className="mt-1 text-3xl md:text-5xl font-extrabold text-slate-900 font-display"
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-slate-600 max-w-3xl mx-auto font-body"
      >
        Infant classroom offers strategies for building positive relationships,
        helping children develop self-regulation and responding to challenging
        behaviors.
      </motion.p>
    </div>
  );
}

/** Badge that accepts an image src and a Tailwind color set (bg-* + text-*) */
function Badge({ icon, color }) {
  return (
    <motion.span
      className="grid place-items-center"
      initial={{ scale: 0.95, opacity: 0.9 }}
      whileInView={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.06 }}
      transition={spring}
    >
      <span
        className={[
          "relative w-16 h-16 rounded-full flex items-center justify-center",
          color, // e.g., "bg-lime-200 text-lime-600"
        ].join(" ")}
      >
        {/* dashed ring uses currentColor from text-* */}
        <span className="absolute inset-0 rounded-full border-2 border-dashed border-current opacity-70" />
        <motion.img
          src={icon}
          alt=""
          className="w-20 h-20 object-contain relative z-[1]"
          initial={{ scale: 0.92, rotate: 0 }}
          whileHover={{ scale: 1.08, rotate: 8 }}
          transition={{ type: "spring", stiffness: 240, damping: 16 }}
        />
      </span>
    </motion.span>
  );
}

function FeatureRow({ item, index, align = "left" }) {
  return (
    <motion.div
      {...fadeUp(index * 0.06)}
      className={`flex items-start gap-4 ${
        align === "right" ? "text-left" : "text-right"
      }`}
    >
      {align === "left" ? (
        <>
          <div className="flex-1">
            <h3 className="font-display text-xl md:text-2xl font-extrabold text-slate-900">
              {item.title}
            </h3>
            <p className="font-body text-slate-600 mt-1 leading-relaxed">
              {item.text}
            </p>
          </div>
          <Badge icon={item.icon} color={item.color} />
        </>
      ) : (
        <>
          <Badge icon={item.icon} color={item.color} />
          <div className="flex-1">
            <h3 className="font-display text-xl md:text-2xl font-extrabold text-slate-900">
              {item.title}
            </h3>
            <p className="font-body text-slate-600 mt-1 leading-relaxed">
              {item.text}
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}

/** Polaroid-style image card for the center hero image */
function Polaroid({
  src,
  alt = "Kids activities",
  rotate = 4,
  floatDelay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, rotate: rotate - 6, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      whileHover={{ y: -6, rotate: rotate + 1.5 }}
      transition={spring}
      className="relative mx-auto w-[260px] sm:w-[340px] md:w-[420px] lg:w-[500px]"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: floatDelay,
        }}
        className="rounded-[22px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.15)] ring-1 ring-black/5"
      >
        <div className="p-3">
          <motion.div className="relative overflow-hidden rounded-[16px]">
            <img
              src={src}
              alt={alt}
              className="w-full h-auto object-contain rounded-[16px]"
            />
            {/* shine sweep */}
            <motion.span
              aria-hidden
              className="absolute inset-0"
              initial={{ x: "-120%", opacity: 0 }}
              whileHover={{ x: "120%", opacity: 0.9 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              style={{
                background:
                  "linear-gradient(115deg, transparent 30%, rgba(255,255,255,.45) 50%, transparent 70%)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
      {/* ground shadow */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-6 rounded-full bg-black/20 blur-xl opacity-40" />
    </motion.div>
  );
}

// ---------- Main section ----------
export default function KidsActivites({
  kicker = "Things for Kids",
  title = "Kids Activites",
  centerImg = DEFAULT_CENTER_IMG,
  leftItems = DEFAULT_LEFT,
  rightItems = DEFAULT_RIGHT,
}) {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* playful corner doodles using your PNGs */}
      <motion.img
        src={kidImge_3}
        alt=""
        className="hidden md:block absolute left-20 top-12 w-32 h-32"
        animate={{ rotate: [0, -12, 12, 10], y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={kidImge_4}
        alt=""
        className="hidden md:block absolute right-20 top-10 w-32 h-32"
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.4,
        }}
      />
      <motion.img
        src={kidImge_5}
        alt=""
        className="hidden md:block absolute left-20 bottom-20 w-32 h-32"
        animate={{ rotate: [0, -12, 12, 10], y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <KickerTitle kicker={kicker} title={title} />

        {/* 3-column layout on lg: left / center / right */}
        <div className="mt-12 grid lg:grid-cols-[1fr_auto_1fr] gap-10 md:gap-14 items-center">
          {/* Left column */}
          <div className="space-y-10 max-w-md ml-auto">
            {leftItems.map((it, i) => (
              <FeatureRow key={i} item={it} index={i} align="left" />
            ))}
          </div>

          {/* Center polaroid */}
          <Polaroid src={centerImg} />

          {/* Right column */}
          <div className="space-y-10 max-w-md mr-auto">
            {rightItems.map((it, i) => (
              <FeatureRow key={i} item={it} index={i} align="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
