import React from "react";
import { motion } from "framer-motion";
import { Stars } from "lucide-react";
import { Link } from "react-router-dom";

const DEFAULT_ITEMS = [
  {
    title: "Learn And Play",
    text: "With the criteria of playing and learning together, children will have a comfortable.",
    img: "/images/img1.png",
    color: {
      base: "bg-[#ff6f6f]",
      dark: "shadow-[#d94a4a]",
      ring: "ring-[#ffd0d0]",
      dot: "bg-[#ffe8e8]",
    },
  },
  {
    title: "Nutritious Meal",
    text: "Children's meals need to be provided with all the nutrients necessary for a day of play.",
    img: "/images/img2.png",
    color: {
      base: "bg-[#ffc21e]",
      dark: "shadow-[#cc9818]",
      ring: "ring-[#fff0c2]",
      dot: "bg-[#fff7dd]",
    },
  },
  {
    title: "Great Teachers",
    text: "Experienced and dedicated teachers team will help your child develop more in all aspects.",
    img: "/images/img3.png",
    color: {
      base: "bg-[#98c26a]",
      dark: "shadow-[#73964f]",
      ring: "ring-[#dff0c9]",
      dot: "bg-[#edf7de]",
    },
  },
  {
    title: "Cute Environment",
    text: "The colorful environment is suitable for children's age, making them more accessible.",
    img: "/images/img4.png",
    color: {
      base: "bg-[#20b4ff]",
      dark: "shadow-[#158cc8]",
      ring: "ring-[#c9edff]",
      dot: "bg-[#e9f8ff]",
    },
  },
];

const cardReveal = {
  hidden: { opacity: 0, y: 10, scale: 0.985 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.06,
      type: "spring",
      stiffness: 140,
      damping: 16,
      mass: 0.7,
    },
  }),
};

const SectionTitle = () => (
  <div className="text-center">
    {/* cursive kicker */}
    <motion.p
      initial={{ opacity: 0, y: -6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.35 }}
      className="uppercase tracking-[0.18em] text-pink-500 font-cursive text-sm md:text-base"
    >
      Why choose us
    </motion.p>

    {/* main heading with weight-like morph */}
    <motion.h2
      initial={{ opacity: 0, y: 8, letterSpacing: "-0.02em", scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, letterSpacing: "-0.04em", scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="mt-1 text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-display"
      // If you want true variable-weight morph (Baloo 2 supports it), uncomment:
      // style={{ fontVariationSettings: '"wght" 760' }}
      // whileHover={{ fontVariationSettings: '"wght" 800' }}
    >
      Our Core Values
    </motion.h2>

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mt-3 text-slate-600 max-w-3xl mx-auto font-body"
    >
      With our kid-first approach, learning feels like play, and every day
      builds character, creativity, and confidence.
    </motion.p>
  </div>
);

function Card({ item, index }) {
  return (
    <motion.article
      custom={index}
      variants={cardReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={[
        "relative rounded-[28px] px-6 pt-8 pb-7",
        "text-white shadow-lg",
        item.color.base,
        `shadow-xl ${item.color.dark}/50`,
      ].join(" ")}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      {/* image circle with dashed ring */}
      <div className="flex justify-center">
        <motion.div
          className="relative w-40 h-40"
          initial={{ scale: 0.96, opacity: 0.85 }}
          whileInView={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 180, damping: 16 }}
        >
          <div className={`absolute inset-0 rounded-full ${item.color.dot}`} />
          <img
            src={item.img}
            alt={item.title}
            className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] object-cover rounded-full"
          />
          {/* dashed ring */}
          <motion.div
            className={`absolute inset-2 rounded-full border-2 border-dashed ${item.color.ring}`}
            whileHover={{ rotate: 12 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
          />
          {/* shine sweep on hover */}
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full"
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

      {/* title with weighty bounce feel */}
      <div className="mt-6 text-center">
        <motion.span
          className="inline-flex items-center gap-2 text-lg md:text-2xl font-extrabold drop-shadow-sm font-display"
          whileHover={{ scale: 1.04, letterSpacing: "0.01em" }}
          transition={{ type: "spring", stiffness: 250, damping: 18 }}
        >
          <Stars className="w-5 h-5" /> {item.title}
        </motion.span>
      </div>

      {/* body */}
      <p className="mt-3 text-center text-white/90 text-sm md:text-base leading-relaxed max-w-xs mx-auto font-body">
        {item.text}
      </p>

      {/* bottom lift shadow to fake depth */}
      <motion.div
        className="pointer-events-none absolute bottom-3 left-6 right-6 h-3 rounded-full opacity-40"
        initial={{ filter: "blur(16px)", opacity: 0.2 }}
        whileHover={{ opacity: 0.55 }}
        style={{ background: "rgba(0,0,0,0.35)" }}
      />
    </motion.article>
  );
}

export default function WhyUsAnimated({ items = DEFAULT_ITEMS }) {
  return (
    <section className="relative py-14 md:py-20 overflow-hidden">
      {/* soft background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-pink-200/35 blur-3xl" />
        <div className="absolute -bottom-28 -right-20 w-96 h-96 rounded-full bg-indigo-200/35 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionTitle />

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <Card key={i} item={item} index={i} />
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mt-12 flex lg:items-center justify-between flex-col lg:flex-row gap-2.5"
        >
          <div>
            <p className="font-display font-extrabold text-2xl md:text-3xl text-slate-900">
              <span className="text-pink-600 font-cursive text-3xl md:text-4xl mr-2">
                How To
              </span>
              Let Your Child Study{" "}
              <span className="text-pink-600 font-cursive text-3xl md:text-4xl mr-2">
             Aval Foundation
              </span>
            </p>
            <p className="font-body text-slate-600 font-semibold  ">
              Let your child attend Kindori Kindergarten to help your child
              develop comprehensively in all aspects.
            </p>
          </div>

          <Link
            to={"contact-us"}
            className="items-center w-fit ms-auto text-center gap-2 rounded-full bg-pink-500 text-white px-6 py-3 font-semibold shadow-lg shadow-pink-500/20 hover:bg-pink-600 hover:shadow-pink-500/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
          >
            Enroll Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
