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
    <div className="fixed bottom-4 right-4 z-[100] sm:bottom-6 sm:right-6">
      <motion.button
        type="button"
        onClick={toggleAssistant}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 18, bounce: 0.35 }}
        whileHover={{ scale: 1.03, y: -2, boxShadow: "0 18px 45px rgba(99, 102, 241, 0.24)" }}
        whileTap={{ scale: 0.96 }}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        className="flex items-center gap-3 rounded-full border border-white/70 bg-white/85 px-4 py-3 text-left shadow-[0_18px_48px_rgba(15,23,42,0.16)] backdrop-blur-xl ring-1 ring-indigo-100/80 outline-none transition focus-visible:ring-4 focus-visible:ring-violet-300/60"
      >
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/20">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 20, scale: 0.7 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center"
            >
              {isOpen ? <X size={20} strokeWidth={2.2} /> : <Sparkles size={20} strokeWidth={2.2} />}
            </motion.span>
          </AnimatePresence>
          <span className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_2px_rgba(255,255,255,0.9)]" />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">Ask Ali</p>
          <p className="text-xs text-slate-500">Need help?</p>
        </div>
      </motion.button>
    </div>
  );
};

export default AssistantButton;
