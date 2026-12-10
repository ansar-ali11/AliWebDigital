import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const ROTATING_WORDS = ["Websites", "Brands", "Dashboards", "Products"];
const EASE = [0.16, 1, 0.3, 1] as const;

function WordRotator() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % ROTATING_WORDS.length),
      2600
    );
    return () => clearInterval(id);
  }, []);

  const longestWord = ROTATING_WORDS.reduce((a, b) =>
    a.length >= b.length ? a : b
  );

  return (
    <span className="relative inline-grid overflow-hidden align-bottom text-electric">
      {/* Reserve width & height */}
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {longestWord}
      </span>
      <span className="col-start-1 row-start-1 block">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={ROTATING_WORDS[index]}
            initial={
              reduceMotion ? false : { y: "100%", opacity: 0 }
            }
            animate={{ y: "0%", opacity: 1 }}
            exit={reduceMotion ? undefined : { y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="block whitespace-nowrap"
          >
            {ROTATING_WORDS[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE },
    },
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };

  return (
    <section className="relative pt-40 md:pt-44 pb-24 md:pb-32 px-6 overflow-hidden">
      {/* Ambient orbs — softened */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 size-[600px] rounded-full bg-electric/[0.08] blur-[140px] animate-float-orb"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-40 size-[500px] rounded-full bg-electric/[0.05] blur-[120px] animate-float-orb"
        style={{ animationDelay: "-6s" }}
      />

      {/* Subtle grid, faded at edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0a1a3a 1px, transparent 1px), linear-gradient(to bottom, #0a1a3a 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-6xl mx-auto"
      >
        {/* Eyebrow — plain text, no badge chrome */}
        <motion.p
          variants={item}
          className="mb-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-navy/50"
        >
          Premium Digital Studio
        </motion.p>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display font-black leading-[0.95] tracking-[-0.035em] text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] text-navy"
        >
          <span className="block">We craft</span>
          <span className="block">
            <WordRotator />
          </span>
          <span className="block">that convert.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={item}
          className="mt-10 max-w-xl text-base md:text-lg text-navy/55 leading-relaxed font-light"
        >
          Web development, branding, UI/UX, and digital presence for ambitious
          founders. We turn complex products into elegant, high-performance
          experiences.
        </motion.p>

        {/* CTAs — sharper, rectangular, understated */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center"
        >
          <Link
            to="/projects"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-navy text-white text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-electric transition-colors duration-300"
          >
            View Projects
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-7 py-3.5 border border-navy/20 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy hover:border-navy hover:bg-navy hover:text-white transition-colors duration-300"
          >
            Contact Us
          </Link>
        </motion.div>

        {/* Stats — clean row, no borders, sits below */}
        <motion.div
          variants={item}
          className="mt-14 grid grid-cols-3 gap-6 max-w-md"
        >
          {[
            ["5★", "Rating"],
            ["100%", "Satisfaction"],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="text-xl md:text-2xl font-bold text-navy tracking-tight">
                {num}
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-navy/40 mt-1">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}