import { RefreshCw, Sparkles, X } from "lucide-react";
import React from "react";

interface HeaderProps {
  onRefresh?: () => void;
  onClose?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRefresh, onClose }) => {
  return (
    <div className="border-b border-white/10 bg-navy px-4 py-3.5 text-white sm:px-5 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        
        {/* Profile Section */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-electric" />
            {/* Online Indicator */}
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-navy" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">Ask Ali</h3>
            <p className="text-[11px] font-medium text-white/50 tracking-wide">
              AI Assistant · Online
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          {onRefresh ? (
            <button
              type="button"
              onClick={onRefresh}
              className="grid size-8 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Refresh conversation"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          ) : null}

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="grid size-8 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
        
      </div>
    </div>
  );
};

export default Header;