import React from "react";
import { Sparkles } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <div className="border-t border-navy/5 bg-gradient-to-b from-white to-navy/[0.02] px-4 py-3.5">
      <div className="flex items-center justify-center gap-2">
        <span className="h-px w-4 bg-gradient-to-r from-transparent to-electric/30" />
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">
          Powered by <span className="text-electric">AliWebDigital</span>
          <Sparkles size={11} className="text-electric/70" />
        </p>
        <span className="h-px w-4 bg-gradient-to-l from-transparent to-electric/30" />
      </div>
    </div>
  );
};

export default Footer;