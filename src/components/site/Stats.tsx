import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

// We define the stats directly here to fix the count. 
// You can safely remove the `stats` import from "@/data/site" for this component.
const STATS_DATA = [
  { value: "5", label: "Projects Delivered" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24h", label: "Response Time" },
  { value: "2+", label: "Years Experience" },
];

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  // Extract numbers and suffixes (like %, +, h)
  const numMatch = value.match(/[0-9.]+/);
  const num = numMatch ? parseFloat(numMatch[0]) : 0;
  const suffix = value.replace(/[0-9.]/g, "");
  
  const mv = useMotionValue(0);
  // Using Math.round to ensure clean numbers, we don't want decimals incrementing
  const rounded = useTransform(mv, (v) => Math.round(v).toString() + suffix);

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, num, { 
        duration: 1.8, 
        ease: [0.16, 1, 0.3, 1] 
      });
      return controls.stop;
    }
  }, [inView, mv, num]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function Stats() {
  return (
    <section className="relative py-24 md:py-32 px-6 bg-navy text-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 right-0 size-[600px] rounded-full bg-electric/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 left-0 size-[400px] rounded-full bg-electric/5 blur-[100px]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric mb-4">
              Our Impact
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-[1.1] tracking-[-0.02em]">
              Numbers that quietly <br className="hidden md:block" />
              do the <span className="text-electric">talking</span>.
            </h2>
          </div>
          <p className="text-white/50 max-w-sm text-base leading-relaxed font-light lg:text-right">
            Building products with founders, agencies, and creators 
            across continents. We focus on quality over quantity.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS_DATA.map((s, i) => (
            <motion.div 
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col gap-4 p-8 md:p-10 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-300 overflow-hidden"
            >
              {/* Subtle hover highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <span className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tighter text-white">
                <Counter value={s.value} />
              </span>
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 group-hover:text-white/70 transition-colors duration-300">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}