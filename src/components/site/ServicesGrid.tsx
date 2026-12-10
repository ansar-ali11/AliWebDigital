import { services } from "@/data/site";
import { Reveal } from "./Reveal";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import * as Icons from "lucide-react";

// Map service slugs to icons — fall back to a default
const ICON_MAP: Record<string, keyof typeof Icons> = {
  "web-development": "Code2",
  "brand-identity": "Palette",
  "ui-ux-design": "Figma",
  "admin-panels": "LayoutDashboard",
  "portfolio-sites": "Briefcase",
  "business-websites": "Globe",
  "digital-strategy": "Compass",
  "seo": "Search",
  "ecommerce": "ShoppingBag",
  "maintenance": "Wrench",
};

function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const name = ICON_MAP[slug] ?? "Sparkles";
  const Icon = Icons[name] as React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  return <Icon size={20} strokeWidth={1.75} className={className} />;
}

export function ServicesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className="relative py-24 md:py-28 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {heading && (
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 md:mb-20">
              <div className="lg:col-span-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-navy/40 mb-4">
                  01 — What we do
                </p>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy leading-[1.05] tracking-[-0.02em]">
                  Services built for{" "}
                  <span className="text-electric">growth</span>, not billable hours.
                </h2>
              </div>
              <p className="lg:col-span-4 text-navy/60 leading-relaxed font-light lg:pb-1">
                Senior-led engagements across six core capabilities. No
                handoffs, no account managers — the people who pitch are the
                people who build.
              </p>
            </div>
          </Reveal>
        )}

        {/* Card-based grid — not a border matrix */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {services.map((s, i) => {
            const slug =
              s.slug ?? s.title.toLowerCase().replace(/\s+/g, "-");
            return (
              <Reveal key={s.number} delay={Math.min(i * 0.04, 0.2)}>
                <Link
                  to="/services/$slug"
                  params={{ slug }}
                  className="group relative flex flex-col h-full rounded-2xl bg-white border border-navy/[0.08] p-7 md:p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-[0_16px_48px_-24px_rgba(15,23,42,0.25)]"
                >
                  {/* Top row: number + icon */}
                  <div className="flex items-start justify-between mb-7">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-navy/30 group-hover:text-electric transition-colors">
                      {s.number}
                    </span>
                    <div className="size-10 rounded-lg bg-navy/[0.04] grid place-items-center text-navy/60 transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                      <ServiceIcon slug={slug} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl md:text-2xl text-navy tracking-[-0.015em] leading-tight mb-3">
                    {s.title}
                  </h3>

                  {/* Description — clamped for rhythm */}
                  <p className="text-[15px] text-navy/55 leading-relaxed line-clamp-3 flex-1">
                    {s.description}
                  </p>

                  {/* Bottom affordance */}
                  <div className="mt-6 pt-5 border-t border-navy/[0.06] flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/50 group-hover:text-navy transition-colors">
                      Explore service
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-navy/40 transition-all duration-300 group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}