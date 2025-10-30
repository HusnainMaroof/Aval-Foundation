// NavBar.jsx
import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

/** Update labels/paths as needed */
const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Calendar", to: "/calendar" },
  { label: "About Us", to: "/about-us" },
  { label: "Contact Us", to: "/contact-us" },
];

const Item = ({ children }) => (
  <span className="relative inline-flex items-center gap-2">{children}</span>
);

const itemVariants = {
  hidden: { opacity: 0, y: -6 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.06 * i,
      type: "spring",
      stiffness: 360,
      damping: 24,
    },
  }),
  hover: { y: -2 },
};

const bubbleVariants = {
  rest: { width: 0, opacity: 0 },
  hover: { width: "100%", opacity: 1, transition: { duration: 0.18 } },
};

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkBase =
    "relative block px-3 py-2 rounded-full text-sm md:text-[15px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const linkClass = ({ isActive }) =>
    [
      linkBase,
      isActive
        ? "bg-pink-500 text-white focus-visible:ring-pink-500"
        : "text-slate-800 hover:bg-pink-50 focus-visible:ring-indigo-400",
    ].join(" ");

  const ctaClass =
    "inline-flex items-center gap-2 rounded-full bg-pink-500 text-white px-4 py-2 font-semibold shadow-md shadow-pink-500/20 hover:bg-pink-600 hover:shadow-pink-500/30 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 focus-visible:ring-offset-2";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className={[
        "sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-white/70",
        "bg-white/90",
        elevated
          ? "shadow-[0_6px_30px_-15px_rgba(0,0,0,0.25)] border-b border-white/60"
          : "",
      ].join(" ")}
    >
      {/* soft gradient strip that matches hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-1 h-1 bg-gradient-to-r from-pink-200 via-indigo-200 to-amber-200"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top row */}
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src="/images/logo.png"
              alt="Aval Foundation logo"
              className="h-10 w-auto"
            />
            <span className="sr-only">Aval Foundation</span>
            {!prefersReducedMotion && (
              <motion.span
                className="hidden sm:inline-flex items-center gap-1 rounded-full bg-pink-100 text-pink-700 px-2 py-0.5 text-[11px] font-semibold ring-1 ring-pink-200"
                animate={{ rotate: [0, 5, -4, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles className="h-3 w-3" /> since 2015
              </motion.span>
            )}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item, i) => (
              <motion.div
                key={item.to}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                animate="show"
                whileHover="hover"
              >
                <NavLink to={item.to} className={linkClass}>
                  <Item>
                    {item.label}
                    {/* playful underline bubble */}
                    <motion.span
                      variants={bubbleVariants}
                      initial="rest"
                      whileHover="hover"
                      className="absolute left-0 -bottom-[2px] h-[3px] bg-pink-500/90 rounded-full"
                      style={{ right: 0 }}
                      aria-hidden
                    />
                  </Item>
                </NavLink>
              </motion.div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link to={"/contact-us"} className={ctaClass}>
              Enroll for 2025
            </Link>
          </div>

          {/* Mobile toggle */}
          <motion.button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.95 }}
            className="md:hidden inline-flex items-center justify-center rounded-2xl p-2 text-slate-700 hover:bg-pink-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
            animate={open ? { rotate: 90 } : { rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>

        {/* Mobile panel */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-nav"
              key="mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24 }}
              className="md:hidden overflow-hidden"
            >
              <div className="rounded-2xl bg-gradient-to-br from-pink-50 via-indigo-50 to-amber-50 ring-1 ring-white/60 shadow-inner p-2 mb-3">
                <nav className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                    >
                      <NavLink
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          [
                            "block w-full px-4 py-2 rounded-xl text-[15px] font-medium",
                            isActive
                              ? "bg-pink-500 text-white"
                              : "text-slate-800 hover:bg-white/70",
                          ].join(" ")
                        }
                      >
                        {item.label}
                      </NavLink>
                    </motion.div>
                  ))}
                  <Link
                    to="/admissions"
                    onClick={() => setOpen(false)}
                    className={`${ctaClass} justify-center mt-1`}
                  >
                    Enroll for 2025
                  </Link>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
