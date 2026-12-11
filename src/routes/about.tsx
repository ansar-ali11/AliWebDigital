import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Stats } from "@/components/site/Stats";
import { ContactSection } from "@/components/site/ContactSection";
import { Reveal } from "@/components/site/Reveal";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AliWebDigital" },
      {
        name: "description",
        content:
          "AliWebDigital is a premium digital studio focused on craft, performance and lasting partnerships.",
      },
      { property: "og:title", content: "About — AliWebDigital" },
      { property: "og:url", content: "https://www.aliwebdigital.in/about" },
      { property: "og:image", content: "https://www.aliwebdigital.in/og-image.png" },
      { property: "og:image:alt", content: "AliWebDigital website design and branding showcase" },
      { property: "og:site_name", content: "AliWebDigital" },
      { name: "twitter:site", content: "@AliWebDigital" },
      { name: "twitter:image", content: "https://www.aliwebdigital.in/og-image.png" },
      { name: "twitter:image:alt", content: "AliWebDigital website design and branding showcase" },
    ],
    links: [{ rel: "canonical", href: "https://www.aliwebdigital.in/about" }],
  }),
  component: AboutPage,
});

const principles = [
  { n: "01", t: "Craft over speed", d: "We measure twice, ship once. Quality compounds; shortcuts don't." },
  { n: "02", t: "Senior-first delivery", d: "No hand-offs to junior teams. The people you meet are the people who build." },
  { n: "03", t: "Design + engineering", d: "Motion, performance, and accessibility are baked in from the first sketch." },
  { n: "04", t: "Long-term partners", d: "Most of our clients return. We design relationships, not transactions." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title={<>AliWebDigital is a boutique digital studio built for founders who want exceptional work.</>}
        description="We deliver modern websites, digital products, and brand systems with senior-led craft and a clear focus on business results."
      />

      {/* Approach Section */}
      <section className="px-6 py-24 md:py-32 bg-white relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-navy/40 mb-6">Our approach</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-navy tracking-[-0.02em] leading-[1.1]">
                We treat every project like our own product.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="space-y-6 text-navy/60 text-lg md:text-xl leading-relaxed font-light">
                <p>
                  We started AliWebDigital to build the kind of work we love using —
                  fast, beautiful, and quietly intelligent. No bloated processes, no
                  generic templates, no junior-led delivery.
                </p>
                <p>
                  Whether you need a portfolio site, a marketing presence, an admin
                  panel, or a complete brand system, we partner closely with you to
                  ship something premium and effective.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="px-6 py-24 md:py-32 bg-secondary/30 border-y border-navy/[0.05]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Why Choose Us Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal>
              <div className="bg-navy text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute -top-20 -right-20 size-64 bg-electric/20 blur-[80px] rounded-full pointer-events-none" />
                
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric mb-6">
                  Why Choose Us
                </p>
                <h3 className="font-display font-bold text-2xl md:text-3xl leading-tight mb-8">
                  A senior-led team focused on quality and results.
                </h3>
                <div className="space-y-5 text-white/60 leading-relaxed">
                  <p>
                    We focus on quality, speed, and long-term partnerships. Every project is designed to be scalable, accessible, and aligned with your business goals.
                  </p>
                  <p>
                    Our clients choose us because we keep processes lean, craft with intent, and deliver digital experiences that feel premium without the premium overhead.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Principles Grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {principles.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.1}>
                  <div className="group h-full p-8 border border-navy/[0.08] rounded-2xl bg-white shadow-sm hover:shadow-[0_16px_40px_-20px_rgba(15,23,42,0.15)] hover:border-navy/15 hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-start justify-between mb-6">
                      <span className="text-electric font-display font-bold text-sm tracking-widest">
                        {p.n}
                      </span>
                      <CheckCircle2 size={18} className="text-navy/10 group-hover:text-electric transition-colors duration-300" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-navy tracking-[-0.01em] mb-3">
                      {p.t}
                    </h3>
                    <p className="text-navy/60 text-sm leading-relaxed">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Stats />
      <ContactSection />
    </SiteLayout>
  );
}