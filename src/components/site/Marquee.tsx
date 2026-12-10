import { useReducedMotion } from "framer-motion";
import { Sparkle } from "lucide-react";

const SERVICES = [
  "Web Development",
  "Brand Identity",
  "UI / UX Design",
  "Admin Panels",
  "Portfolio Sites",
  "Business Websites",
  "Digital Strategy",
];

const SECONDARY = [
  "React & TypeScript",
  "Performance First",
  "Responsive by Default",
  "SEO Ready",
  "Accessible Interfaces",
];

function Row({
  items,
  reverse = false,
  dim = false,
}: {
  items: string[];
  reverse?: boolean;
  dim?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  // Duplicate 3x so the loop never shows a gap
  const loop = [...items, ...items, ...items];

  return (
    <div
      className={`flex w-max will-change-transform ${
        reduceMotion ? "" : reverse ? "animate-marquee-reverse" : "animate-marquee"
      } group-hover:[animation-play-state:paused]`}
    >
      {loop.map((t, i) => (
        <div
          key={`${t}-${i}`}
          className="flex items-center gap-6 md:gap-8 px-5 md:px-7 shrink-0"
        >
          <span
            className={`font-display font-bold uppercase tracking-[-0.01em] whitespace-nowrap ${
              dim
                ? "text-[15px] md:text-lg text-navy/25"
                : "text-xl md:text-2xl lg:text-[28px] text-navy/70"
            }`}
          >
            {t}
          </span>
          <Sparkle
            size={dim ? 10 : 14}
            className={dim ? "text-electric/30" : "text-electric/60"}
            fill="currentColor"
            strokeWidth={0}
          />
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="relative border-y border-navy/[0.08] py-10 md:py-12 overflow-hidden bg-white">
      {/* Edge fades — mask the hard clip */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 z-10 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 z-10 bg-gradient-to-l from-white to-transparent"
      />

      {/* Small centered label — gives the marquee context */}
      <div className="relative z-20 flex justify-center mb-6 md:mb-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-navy/35">
          What we do
        </p>
      </div>

      {/* Two counter-scrolling rows */}
      <div className="group flex flex-col gap-5 md:gap-6">
        <Row items={SERVICES} />
        <Row items={SECONDARY} reverse dim />
      </div>

      {/* Inject keyframes — move to global CSS in production */}
      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        @keyframes marquee-scroll-reverse {
          from { transform: translateX(-33.333%); }
          to   { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee-scroll 40s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-scroll-reverse 55s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee,
          .animate-marquee-reverse {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}