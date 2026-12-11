import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import React from "react";

interface AssistantButtonProps {
  isOpen: boolean;
  toggleAssistant: () => void;
}

export const AssistantButton: React.FC<AssistantButtonProps> = ({
  isOpen,
  toggleAssistant,
}) => {
  return (
    <motion.button
      type="button"
      onClick={toggleAssistant}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isOpen ? "Close assistant" : "Open assistant"}
      className="group relative flex items-center justify-center h-14 w-14 sm:w-auto sm:h-auto sm:px-5 sm:py-3 rounded-full bg-navy text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/10 outline-none focus-visible:ring-4 focus-visible:ring-electric/30 overflow-hidden"
    >
      {/* Subtle background glow on hover */}
      <div className="absolute inset-0 bg-electric/0 group-hover:bg-electric/10 transition-colors duration-300" />

      <div className="relative flex items-center gap-3">
        {/* Icon Container with Animated Swap */}
        <div className="relative flex h-8 w-8 items-center justify-center shrink-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center text-white"
            >
              {isOpen ? <X size={20} strokeWidth={2.5} /> : <Sparkles size={20} strokeWidth={2.5} />}
            </motion.span>
          </AnimatePresence>
          
          {/* Online Indicator */}
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-navy" />
        </div>

        {/* Text that reveals on desktop */}
        <div className="hidden sm:block min-w-0 pr-1">
          <p className="text-[13px] font-bold tracking-wide text-white">
            {isOpen ? "Close Chat" : "Ask Ali"}
          </p>
        </div>
      </div>
    </motion.button>
  );
};

export default AssistantButton;