import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Image assets from your theme
import aboutUsimgteacherwithKids from "../../public/images/aboutUs-imgteacherwithKids.png";
import aboutus_img_stick from "../../public/images/aboutus_img_stick.png";
import about_us_imge_cloud from "../../public/images/about_us_imge_cloud.png";
import aboutUs_img_bird from "../../public/images/aboutUs_img_bird.png";
import about_us_image_heart from "../../public/images/about_us_image_heart.png";

/**
 * AboutUsSection — photo pair like the reference, but cleaner
 * - Two "polaroid" cards with thick white frame, heavy soft shadow
 * - Curved dotted orbit path in the background
 * - Floating stickers (cloud, bird, heart)
 * - On‑scroll reveal + hover lift/shine
 */

export default function AboutUsSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* soft background blobs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-pink-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-28 w-[28rem] h-[28rem] rounded-full bg-indigo-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-8 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* LEFT: image structure (polaroids + orbit + stickers) */}
        <div className="relative mx-auto w-full max-w-[560px] ">
          {/* dotted orbit path */}

          {/* Top polaroid */}
          <Polaroid
            src={aboutUsimgteacherwithKids}
            alt="Kids playing"
            rotate={6}
            className="origin-bottom-left translate-x-6 md:translate-x-10 w-full h-full hidden md:block "
            floatDelay={0}
          />

          {/* Stickers */}
          <motion.img
            src={about_us_imge_cloud}
            alt="cloud"
            className="absolute -left-6 md:-left-1 top-96 w-12 md:w-14 "
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src={aboutus_img_stick}
            alt="stick"
            className="absolute -right-4 md:left-[20%] -bottom-60 md:bottom-20 w-12 md:w-14 "
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src={aboutUs_img_bird}
            alt="bird"
            className="absolute right-14 md:right-24 top-[42%] w-10 md:w-12 "
            animate={{ rotate: [0, -8, 8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src={about_us_image_heart}
            alt="heart"
            className="absolute   right-[50%] md:right-10 top-70 md:top-5 w-10 md:w-12"
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            }}
          />
        </div>

        {/* RIGHT: copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.35 }}
            className="text-pink-500 uppercase tracking-[0.18em] font-cursive text-sm"
          >
            Guiding the young generation
          </motion.p>

          <motion.h2
            initial={{
              opacity: 0,
              y: 10,
              letterSpacing: "-0.01em",
              scale: 0.98,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              letterSpacing: "-0.03em",
              scale: 1,
            }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            className="mt-1 text-3xl md:text-5xl font-extrabold text-slate-900 font-display"
          >
            Guiding The Young Generation
            <br className="hidden md:block" /> To Success.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-4 text-slate-600 font-body"
          >
            Operating since 1996, Kindori Kindergarten provides quality early
            childhood education through its three year old and four year old
            group kindergarten programs. Our primary focus is the wellbeing of
            every child.
          </motion.p>

          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ type: "spring", stiffness: 140, damping: 16 }}
            >
              <h3 className="font-display text-xl md:text-2xl font-extrabold text-slate-900">
                Our Vision
              </h3>
              <p className="mt-2 text-slate-600 font-body">
                We acknowledge that all members of our community including
                children, families and teachers have rights and all
                interactions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 16,
                delay: 0.05,
              }}
            >
              <h3 className="font-display text-xl md:text-2xl font-extrabold text-slate-900">
                Our Mission
              </h3>
              <p className="mt-2 text-slate-600 font-body">
                Kindori Kindergarten is a vibrant learning community where
                families, staff and The University of Queensland work together.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4 }}
            className="mt-8"
          >
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-pink-500 text-white px-6 py-3 font-semibold shadow-lg shadow-pink-500/20 hover:bg-pink-600 hover:shadow-pink-500/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2"
            >
              Learn More About Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// --- Local components ---
function Polaroid({ src, alt, rotate = 0, className = "", floatDelay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, rotate: rotate - 6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.5 }}
      whileHover={{ y: -6, rotate: rotate + (rotate > 0 ? 1.5 : -1.5) }}
      transition={{ type: "spring", stiffness: 160, damping: 18 }}
      className={["relative w-[86%] md:w-[78%]", className].join(" ")}
    >
      {/* thick white frame */}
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
              className="w-full h-auto object-cover rounded-[16px]"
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
    </motion.div>
  );
}
