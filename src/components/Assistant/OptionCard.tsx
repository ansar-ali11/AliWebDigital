import {
  ArrowRight,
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
    return <Compass className="h-4 w-4" />;
  }

  if (id.includes("ai") || id.includes("bot") || id.includes("chat")) {
    return <Bot className="h-4 w-4" />;
  }

  if (id.includes("mobile") || id.includes("app")) {
    return <Phone className="h-4 w-4" />;
  }

  if (id.includes("price") || id.includes("budget") || id.includes("quote")) {
    return <BadgeDollarSign className="h-4 w-4" />;
  }

  if (id.includes("consult") || id.includes("calendar") || id.includes("meeting")) {
    return <CalendarDays className="h-4 w-4" />;
  }

  if (id.includes("faq") || id.includes("help") || id.includes("support")) {
    return <CircleHelp className="h-4 w-4" />;
  }

  if (id.includes("project") || id.includes("folder") || id.includes("view")) {
    return <FolderKanban className="h-4 w-4" />;
  }

  return <Sparkles className="h-4 w-4" />;
};

export const OptionCard: React.FC<OptionCardProps> = ({ option, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(option)}
      className="group flex w-full items-center justify-between rounded-[1.15rem] border border-slate-200/80 bg-gradient-to-br from-white to-slate-50 px-3.5 py-3 text-left shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-[0_12px_30px_rgba(129,140,248,0.15)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
          {option.icon ? <span className="text-sm">{option.icon}</span> : getOptionIcon(option)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800">{option.title}</p>
          <p className="truncate text-xs text-slate-500">{option.description ?? "Tap to continue"}</p>
        </div>
      </div>

      <div className="ml-2 flex shrink-0 items-center gap-2">
        <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
        <ChevronRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
      </div>
    </button>
  );
};

export default OptionCard;
