import { RefreshCw, Sparkles, X } from "lucide-react";
import React from "react";

interface HeaderProps {
  onRefresh?: () => void;
  onClose?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRefresh, onClose }) => {
  return (
    <div className="border-b border-white/20 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 px-3.5 py-3.5 text-white shadow-[0_14px_40px_rgba(99,102,241,0.22)] sm:px-4 sm:py-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur">
            <Sparkles className="h-5 w-5" />
            <span className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Ask Ali</h3>
            <p className="text-xs text-indigo-100">AliWebDigital Virtual Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onRefresh ? (
            <button
              type="button"
              onClick={onRefresh}
              className="rounded-full border border-white/20 bg-white/10 p-2 transition hover:bg-white/20"
              aria-label="Refresh conversation"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          ) : null}

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/20 bg-white/10 p-2 transition hover:bg-white/20"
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
