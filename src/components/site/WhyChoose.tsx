import { motion } from "framer-motion";
import {
  Wallet,
  Code2,
  Zap,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

const ITEMS = [
  {
    icon: Wallet,
    title: "Transparent pricing",
    body: "Fixed-scope quotes with no surprise invoices. You know the number before we start.",
    span: "md:col-span-2",
    accent: true,
  },
  {
    icon: Code2,
    title: "Built from scratch",
    body: "No page builders, no recycled templates. Every site is coded for your business.",
    span: "md:col-span-2",
    accent: false,
  },
  {
    icon: Zap,
    title: "Ship in weeks",
    body: "Most projects go live in 2–4 weeks without cutting corners on quality.",
    span: "md:col-span-2",
    accent: false,
  },
  {
    icon: ShieldCheck,
    title: "Support that answers",
    body: "Direct line to the team that built it. No ticket queues, no offshore handoffs.",
    span: "md:col-span-2",
    accent: false,
  },
  {
    icon: Sparkles,
    title: "Modern stack",
    body: "React, TypeScript, and performance budgets baked in from day one.",
    span: "md:col-span-2",
    accent: false,
  },
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

export function WhyChoose() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header — left-aligned, editorial */}
        <div className="grid lg:grid-cols-12 gap-10 mb-16 md:mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-navy/40 mb-4">
              Why AliWebDigital
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy leading-[1.05] tracking-[-0.02em]">
              A digital partner built for{" "}
              <span className="text-electric">growth-focused</span> businesses.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="lg:col-span-5 text-base text-navy/60 leading-relaxed font-light lg:pb-2"
          >
            No bloated retainers, no bloated timelines. Just a small team that
            ships clean, fast websites and stays available after launch.
          </motion.p>
        </div>

        {/* Bento grid — 3-column base, asymmetric spans */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                  ease: EASE,
                }}
                className={`group relative rounded-2xl border p-6 md:p-7 transition-all duration-300 hover:-translate-y-0.5 ${
                  item.accent
                    ? "bg-navy text-white border-navy md:col-span-3 md:row-span-1"
                    : "bg-white border-navy/[0.08] hover:border-navy/20 hover:shadow-[0_12px_40px_-20px_rgba(15,23,42,0.25)]"
                }`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center size-10 rounded-lg mb-5 transition-colors ${
                    item.accent
                      ? "bg-white/10 text-electric"
                      : "bg-navy/[0.04] text-navy/70 group-hover:bg-electric/10 group-hover:text-electric"
                  }`}
                >
                  <Icon size={18} strokeWidth={1.75} />
                </div>

                <h3
                  className={`font-display font-bold text-lg md:text-xl tracking-tight mb-2 ${
                    item.accent ? "text-white" : "text-navy"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    item.accent ? "text-white/60 max-w-md" : "text-navy/55"
                  }`}
                >
                  {item.body}
                </p>

                {/* Accent card gets a CTA */}
                {item.accent && (
                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-electric hover:text-white transition-colors"
                  >
                    Get a quote
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}