import { Bot, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";
import type { ChatMessage } from "../../types/assistant";

interface MessageBubbleProps {
  message: ChatMessage;
}

const renderMessageContent = (text: string) => {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];

  lines.forEach((line, lineIndex) => {
    if (!line.trim()) {
      elements.push(<div key={`empty-${lineIndex}`} className="h-1" />);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("• ")) {
      const item = line.replace(/^-\s|^•\s/, "");
      elements.push(
        <li key={`bullet-${lineIndex}`} className="ml-4 list-disc text-sm leading-6 text-inherit">
          {renderInlineText(item)}
        </li>,
      );
      return;
    }

    elements.push(
      <p key={`line-${lineIndex}`} className="text-sm leading-6 text-inherit">
        {renderInlineText(line)}
      </p>,
    );
  });

  return <>{elements}</>;
};

const renderInlineText = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${part}-${index}`} className="font-semibold text-inherit">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return <React.Fragment key={`${part}-${index}`}>{part}</React.Fragment>;
  });
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isAssistant = message.sender === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
    >
      <div className={`flex max-w-[92%] items-end gap-2 sm:max-w-[85%] ${isAssistant ? "flex-row" : "flex-row-reverse"}`}>
        {isAssistant ? (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
            <Bot className="h-4 w-4" />
          </div>
        ) : null}

        <div
          className={`rounded-[1.2rem] px-3.5 py-2.75 text-sm leading-6 shadow-sm ${
            isAssistant
              ? "border border-slate-200/80 bg-white/95 text-slate-700 shadow-slate-200/60"
              : "bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white shadow-indigo-500/20"
          }`}
        >
          {isAssistant ? (
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
              Ask Ali
            </div>
          ) : null}
          <div className="space-y-1">{renderMessageContent(message.text)}</div>
          <p className={`mt-2 text-[10px] font-medium ${isAssistant ? "text-slate-400" : "text-white/70"}`}>
            {new Date(message.timestamp).toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
