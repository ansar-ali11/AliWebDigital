import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone, ArrowUpRight, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -bottom-40 right-0 size-[600px] rounded-full bg-electric/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          {/* Main CTA & Brand */}
          <div className="lg:col-span-5 pr-8">
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-[-0.03em] leading-[1.05]">
              Let's create the <br />
              <span className="text-electric">Standard</span>.
            </h3>
            <p className="text-white/50 mt-6 max-w-md text-lg leading-relaxed font-light">
              Premium web development, branding, and digital experiences for
              ambitious teams. Available for new engagements worldwide.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 mt-10 px-8 py-4 bg-electric text-white text-xs font-bold uppercase tracking-[0.16em] rounded-full hover:bg-white hover:text-navy transition-all duration-300 shadow-[0_0_40px_-10px_rgba(43,127,255,0.5)] hover:shadow-none"
            >
              Start a Project
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8 lg:gap-4 mt-2 lg:mt-0">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6">
                Studio
              </p>
              <ul className="space-y-4 text-sm font-medium">
                {[
                  { to: "/about", label: "About Us" },
                  { to: "/services", label: "Services" },
                  { to: "/pricing", label: "Pricing" },
                  { to: "/projects", label: "Projects" },
                  { to: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.to}>
                    <Link 
                      to={link.to} 
                      className="inline-block text-white/60 hover:text-electric transition-all duration-300 hover:translate-x-1"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6">
                Legal
              </p>
              <ul className="space-y-4 text-sm font-medium">
                <li>
                  <Link to="/refund-policy" className="inline-block text-white/60 hover:text-electric transition-all duration-300 hover:translate-x-1">
                    Refund Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="inline-block text-white/60 hover:text-electric transition-all duration-300 hover:translate-x-1">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4 mt-2 lg:mt-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-6">
              Get in touch
            </p>
            <ul className="space-y-5 text-sm">
              <li className="flex items-center gap-4 group">
                <div className="grid size-10 place-items-center rounded-full bg-white/5 border border-white/10 group-hover:bg-electric/10 group-hover:border-electric/30 transition-colors shrink-0">
                  <Mail size={16} className="text-electric" />
                </div>
                <a href="mailto:aliwebdigital11@gmail.com" className="text-white/70 hover:text-white transition-colors">
                  aliwebdigital11@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="grid size-10 place-items-center rounded-full bg-white/5 border border-white/10 group-hover:bg-electric/10 group-hover:border-electric/30 transition-colors shrink-0">
                  <Phone size={16} className="text-electric" />
                </div>
                <a href="tel:+919502486784" className="text-white/70 hover:text-white transition-colors">
                  +91 9502486784
                </a>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="grid size-10 place-items-center rounded-full bg-white/5 border border-white/10 group-hover:bg-electric/10 group-hover:border-electric/30 transition-colors shrink-0 mt-1">
                  <MapPin size={16} className="text-electric" />
                </div>
                <div className="text-white/60 leading-relaxed">
                  <span className="block text-white font-medium mb-1">Mohammad Ansar Ali</span>
                  <span className="block">Marshall High School Backside,</span>
                  <span className="block">Madhavapatnam, Kakinada,</span>
                  <span className="block">Andhra Pradesh - 533006, India</span>
                </div>
              </li>
            </ul>
            
            {/* Social */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://www.instagram.com/aliwebdigital/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Instagram size={16} className="text-white/70 group-hover:text-electric transition-colors" />
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/70 group-hover:text-white transition-colors">Follow Us</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/[0.08] text-[11px] font-medium text-white/40 gap-4">
          <span>© {new Date().getFullYear()} AliWebDigital. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            Crafted with <Sparkles size={12} className="text-electric" /> precision
          </span>
        </div>
      </div>
    </footer>
  );
}