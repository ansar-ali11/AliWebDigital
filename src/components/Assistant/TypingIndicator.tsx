import { Bot } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-2 rounded-[1.2rem] border border-slate-200/80 bg-white/95 px-3.5 py-2.75 shadow-sm">
        <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
          <Bot className="h-4 w-4" />
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: dot * 0.12 }}
              className="h-2.5 w-2.5 rounded-full bg-indigo-500"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;
