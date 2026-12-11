import { Bot } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";
import type { ChatMessage } from "../../types/assistant";

interface MessageBubbleProps {
  message: ChatMessage;
}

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

const renderMessageContent = (text: string) => {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];

  lines.forEach((line, lineIndex) => {
    if (!line.trim()) {
      elements.push(<div key={`empty-${lineIndex}`} className="h-2" />);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("• ")) {
      const item = line.replace(/^-\s|^•\s/, "");
      elements.push(
        <li key={`bullet-${lineIndex}`} className="ml-4 list-disc text-[13.5px] leading-relaxed text-inherit mb-1">
          {renderInlineText(item)}
        </li>,
      );
      return;
    }

    elements.push(
      <p key={`line-${lineIndex}`} className="text-[13.5px] leading-relaxed text-inherit mb-1">
        {renderInlineText(line)}
      </p>,
    );
  });

  return <>{elements}</>;
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isAssistant = message.sender === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`flex ${isAssistant ? "justify-start" : "justify-end"} mb-3`}
    >
      <div className={`flex max-w-[90%] items-end gap-2.5 sm:max-w-[85%] ${isAssistant ? "flex-row" : "flex-row-reverse"}`}>
        
        {/* Assistant Avatar */}
        {isAssistant ? (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy text-white shadow-sm mb-1">
            <Bot className="h-4 w-4" />
          </div>
        ) : null}

        {/* Message Bubble */}
        <div
          className={`relative px-4 py-3 shadow-sm ${
            isAssistant
              ? "rounded-2xl rounded-tl-sm border border-navy/5 bg-white text-navy/80"
              : "rounded-2xl rounded-tr-sm bg-electric text-white"
          }`}
        >
          <div className="space-y-0.5">{renderMessageContent(message.text)}</div>
          
          {/* Timestamp */}
          <div className={`mt-1.5 flex ${isAssistant ? "justify-start" : "justify-end"}`}>
            <p className={`text-[10px] font-medium tracking-wide ${isAssistant ? "text-navy/30" : "text-white/60"}`}>
              {new Date(message.timestamp).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default MessageBubble;