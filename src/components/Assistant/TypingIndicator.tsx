import { Bot } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-3 rounded-2xl rounded-tl-sm border border-navy/5 bg-white px-4 py-3 shadow-sm">
        {/* Assistant Avatar */}
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
          <Bot className="h-4 w-4" />
        </div>
        
        {/* Bouncing Dots */}
        <div className="flex items-center gap-1.5 px-1">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ y: [0, -4, 0], opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: dot * 0.15,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1.5 rounded-full bg-electric"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;