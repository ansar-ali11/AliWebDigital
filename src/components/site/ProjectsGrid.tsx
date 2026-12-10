import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { projects as fallbackProjects, type Project } from "@/data/site";
import { listProjects } from "@/lib/cms";
import { Reveal } from "./Reveal";
import { motion } from "framer-motion";

type ProjectLike = Project & { imageUrl?: string; slug?: string };

const EASE = [0.16, 1, 0.3, 1] as const;

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// PASTE YOUR IMAGE URL OR PATH HERE:
// If it's in the public folder, it could be "/foodie-screenshot.png"
const PROJECT_IMAGES: Record<string, string> = {
  foodie: "/foodie-screenshot.png", 
};

function ProjectCard({
  project,
  featured = false,
  index,
}: {
  project: ProjectLike;
  featured?: boolean;
  index: number;
}) {
  const slug = project.slug ?? slugify(project.title);
  const href = project.liveUrl ?? `/projects/${slug}`;
  const isExternal = Boolean(project.liveUrl);

  // Fallback to the image in our map, or a live screenshot if no image is provided
  const screenshot = project.imageUrl || PROJECT_IMAGES[slug] || (project.liveUrl ? `https://api.microlink.io/?url=${project.liveUrl}&public/foodieimg.png` : undefined);
  
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const ImageContent = () => {
    if (screenshot && !imgFailed) {
      return (
        <img
          src={screenshot}
          alt={`${project.title} — preview`}
          loading={featured ? "eager" : "lazy"}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`absolute inset-0 size-full object-cover object-top transition-all duration-[900ms] ease-out group-hover:scale-[1.03] ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      );
    }
    return (
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-navy to-[#1e3a8a]">
        <span className="font-display font-black text-[6rem] md:text-[8rem] leading-none text-white/10 select-none">
          {project.title.charAt(0)}
        </span>
      </div>
    );
  };

  // --- FEATURED SPLIT LAYOUT ---
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: Math.min(index * 0.08, 0.3), ease: EASE }}
      >
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="group relative flex flex-col lg:flex-row overflow-hidden rounded-3xl border border-navy/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_80px_-32px_rgba(15,23,42,0.3)]"
        >
          {/* Content Side */}
          <div className="flex flex-1 flex-col justify-center p-8 md:p-12 lg:p-16 order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-electric" />
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-electric">
                Featured Case Study
              </p>
            </div>

            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy tracking-[-0.02em] leading-[1.1] mb-6">
              {project.title}
            </h3>

            <p className="text-navy/60 text-base md:text-lg leading-relaxed max-w-lg mb-8">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {project.tech.slice(0, 6).map((t) => (
                <span key={t} className="rounded-md border border-navy/10 bg-secondary/30 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-navy/70">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-navy group-hover:text-electric transition-colors">
              {isExternal ? "Visit Live Site" : "View Case Study"}
              <span className="grid size-8 place-items-center rounded-full bg-secondary/50 group-hover:bg-electric group-hover:text-white transition-colors duration-300">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative w-full lg:w-[55%] shrink-0 bg-secondary/10 overflow-hidden order-1 lg:order-2 min-h-[350px] lg:min-h-full">
            <ImageContent />
            
            {/* Top badges over the image */}
            <div className="absolute left-6 top-6 flex items-center gap-2 z-10">
              <span className="rounded-full border border-black/10 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-navy backdrop-blur-md shadow-sm">
                {project.category}
              </span>
              <span className="rounded-full border border-black/10 bg-white/90 px-2.5 py-1.5 text-[10px] font-bold tabular-nums text-navy/90 backdrop-blur-md shadow-sm">
                {project.year}
              </span>
            </div>

            {/* Subtle vignette to blend image edges into the card */}
            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.05)] pointer-events-none" />
          </div>
        </a>
      </motion.div>
    );
  }

  // --- STANDARD GRID LAYOUT ---
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.08, 0.3), ease: EASE }}
    >
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_80px_-32px_rgba(15,23,42,0.3)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary/20">
          <ImageContent />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60 pointer-events-none" />
          
          <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
            <ArrowUpRight size={15} />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-navy leading-snug transition-colors duration-300 group-hover:text-electric mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-navy/60 leading-relaxed line-clamp-2">
            {project.description}
          </p>
          
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t} className="rounded-md border border-navy/10 bg-secondary/30 px-2 py-1 text-[10px] font-semibold tracking-wide text-navy/60">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-6 flex items-center justify-between border-t border-navy/[0.06] mt-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy group-hover:text-electric transition-colors duration-300">
              Explore
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-secondary/50 text-navy group-hover:bg-electric group-hover:text-white transition-colors duration-300">
              <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

export function ProjectsGrid({
  heading = true,
  limit,
}: {
  heading?: boolean;
  limit?: number;
}) {
  const [items, setItems] = useState<ProjectLike[]>(fallbackProjects);

  useEffect(() => {
    listProjects()
      .then((rows) => {
        if (rows.length) setItems(rows as unknown as ProjectLike[]);
      })
      .catch(() => {});
  }, []);

  const visible = limit ? items.slice(0, limit) : items;
  const [featured, ...rest] = visible;

  return (
    <section className="bg-secondary/30 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        {heading && (
          <Reveal>
            <div className="mb-16 md:mb-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="h-px w-10 bg-electric" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-navy/50">
                    02 — Selected Work
                  </p>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-navy leading-[1.05] tracking-[-0.03em]">
                  Work we're genuinely <br className="hidden md:block" />
                  <span className="text-electric">proud</span> to ship.
                </h2>
              </div>
              <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
                <p className="text-navy/60 text-lg leading-relaxed font-light max-w-sm lg:text-right">
                  A closer look at the experiences, details, and technology
                  behind recent client work.
                </p>
                <div className="inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-navy/40">
                  <span className="tabular-nums text-navy">
                    {visible.length.toString().padStart(2, "0")}
                  </span>
                  <span className="h-px w-6 bg-navy/20" />
                  Projects
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-navy/15 py-24 text-center">
            <p className="text-base text-navy/50 font-medium">
              No projects published yet — check back soon.
            </p>
          </div>
        ) : (
          <>
            <div className="grid lg:grid-cols-12 gap-6 md:gap-8">
              {featured && (
                <div className="lg:col-span-12">
                  <ProjectCard project={featured} featured index={0} />
                </div>
              )}
              {rest.length > 0 && (
                <div className="lg:col-span-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-2">
                  {rest.map((p, i) => (
                    <ProjectCard key={p.id} project={p} index={i + 1} />
                  ))}
                </div>
              )}
            </div>

            {limit && items.length > limit && (
              <div className="mt-16 flex justify-center">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-3 rounded-full border border-navy/15 bg-white px-8 py-4 text-[12px] font-bold uppercase tracking-[0.16em] text-navy hover:bg-navy hover:text-white hover:border-navy transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  View all projects
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}