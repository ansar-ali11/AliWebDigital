import {
  BadgeDollarSign,
  Bot,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  Compass,
  FolderKanban,
  Phone,
  Sparkles,
} from "lucide-react";
import React from "react";
import type { AssistantOption } from "../../types/assistant";

interface OptionCardProps {
  option: AssistantOption;
  onSelect: (option: AssistantOption) => void;
}

const getOptionIcon = (option: AssistantOption) => {
  const id = option.id.toLowerCase();

  if (id.includes("website") || id.includes("portfolio")) {
    return <Compass className="h-[18px] w-[18px]" />;
  }
  if (id.includes("ai") || id.includes("bot") || id.includes("chat")) {
    return <Bot className="h-[18px] w-[18px]" />;
  }
  if (id.includes("mobile") || id.includes("app")) {
    return <Phone className="h-[18px] w-[18px]" />;
  }
  if (id.includes("price") || id.includes("budget") || id.includes("quote")) {
    return <BadgeDollarSign className="h-[18px] w-[18px]" />;
  }
  if (id.includes("consult") || id.includes("calendar") || id.includes("meeting")) {
    return <CalendarDays className="h-[18px] w-[18px]" />;
  }
  if (id.includes("faq") || id.includes("help") || id.includes("support")) {
    return <CircleHelp className="h-[18px] w-[18px]" />;
  }
  if (id.includes("project") || id.includes("folder") || id.includes("view")) {
    return <FolderKanban className="h-[18px] w-[18px]" />;
  }
  return <Sparkles className="h-[18px] w-[18px]" />;
};

export const OptionCard: React.FC<OptionCardProps> = ({ option, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(option)}
      className="group relative flex w-full items-center justify-between rounded-xl border border-navy/10 bg-white px-4 py-3.5 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/30 hover:shadow-[0_8px_20px_-8px_rgba(43,127,255,0.15)]"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        {/* Icon Box */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy/[0.03] text-navy/60 transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
          {option.icon ? <span className="text-lg">{option.icon}</span> : getOptionIcon(option)}
        </div>
        
        {/* Text Container */}
        <div className="min-w-0 pr-4">
          <p className="truncate text-sm font-semibold text-navy group-hover:text-electric transition-colors">
            {option.title}
          </p>
          <p className="truncate text-[13px] text-navy/50 mt-0.5">
            {option.description ?? "Tap to continue"}
          </p>
        </div>
      </div>

      {/* Arrow Indicator */}
      <div className="shrink-0 flex items-center justify-center size-8 rounded-full bg-navy/[0.02] text-navy/30 transition-all duration-300 group-hover:bg-electric/10 group-hover:text-electric">
        <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </div>
    </button>
  );
};

export default OptionCard;