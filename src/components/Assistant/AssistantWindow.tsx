import { ArrowLeft, ArrowRight, BadgeDollarSign, Bot, CalendarDays, ChevronRight, Compass, FolderKanban, Phone, Search, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { assistantData } from "../../data/assistantData";
import Footer from "./Footer";
import Header from "./Header";
import MessageBubble from "./MessageBubble";
import OptionCard from "./OptionCard";
import TypingIndicator from "./TypingIndicator";
import type { AssistantOption, ChatMessage, ConversationNode } from "../../types/assistant";

interface AssistantWindowProps {
  isOpen: boolean;
  messages: ChatMessage[];
  currentConversation: ConversationNode;
  navigateTo: (nodeId: string) => void;
  goBack: () => void;
  loading: boolean;
  closeAssistant: () => void;
}

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const homeServices: AssistantOption[] = [
  { id: "website", title: "Website Development", description: "Professional sites for growth", next: "website" },
  { id: "ai", title: "AI Chatbots", description: "Automate support and conversations", next: "ai" },
  { id: "mobile-apps", title: "Mobile Apps", description: "Android & iOS experiences", next: "mobile-apps" },
  { id: "pricing", title: "Pricing", description: "Transparent packages and plans", next: "pricing" },
  { id: "portfolio", title: "Portfolio", description: "See recent client work", next: "portfolio" },
  { id: "consultation", title: "Book Consultation", description: "Discuss your next move", next: "consultation" },
];

export const AssistantWindow: React.FC<AssistantWindowProps> = memo(({
  isOpen,
  messages,
  currentConversation,
  navigateTo,
  goBack,
  loading,
  closeAssistant,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading, currentConversation.id]);

  if (!isOpen) return null;

  const isLeadCapture = currentConversation.id.startsWith("lead:");
  const isHomeExperience = currentConversation.id === "home" && messages.length <= 2;

  const handleOptionSelect = useCallback(
    (option: { next?: string; id: string }) => {
      navigateTo(option.next ?? option.id);
    },
    [navigateTo],
  );

  const handleLeadSubmit = useCallback(() => {
    const value = draft.trim();
    if (!value) return;

    const field = currentConversation.id.replace("lead:", "");
    navigateTo(`lead:${field}:${value}`);
    setDraft("");
  }, [currentConversation.id, draft, navigateTo]);

  const handleSearchSelect = useCallback(
    (nodeId: string) => {
      setSearchTerm("");
      navigateTo(nodeId);
    },
    [navigateTo],
  );

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return Object.values(assistantData)
      .filter((entry) => {
        const haystack = [
          entry.title,
          entry.message,
          ...entry.options.map((option) => `${option.title} ${option.description ?? ""}`),
        ]
          .join(" ")
          .toLowerCase();

        return haystack.includes(query);
      })
      .slice(0, 5);
  }, [searchTerm]);

  const suggestedOptions = useMemo(() => {
    return currentConversation.options.filter((option) => option.id !== "back-home").slice(0, 3);
  }, [currentConversation.options]);

  const highlightText = useCallback(
    (text: string) => {
      const query = searchTerm.trim();

      if (!query) {
        return text;
      }

      const regex = new RegExp(`(${escapeRegExp(query)})`, "ig");
      const parts = text.split(regex);

      return parts.map((part, index) => {
        const isMatch = part.toLowerCase() === query.toLowerCase();

        return (
          <span key={`${part}-${index}`} className={isMatch ? "font-semibold text-indigo-600" : ""}>
            {part}
          </span>
        );
      });
    },
    [searchTerm],
  );

  const renderServicePanel = () => {
    switch (currentConversation.id) {
      case "website":
        return (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[24px] border border-slate-200/80 bg-white/85 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.05)] backdrop-blur"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Website Development</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Professional websites that turn visits into growth.</h3>
              </div>
              <div className="rounded-2xl bg-indigo-50 p-2.5 text-indigo-600">
                <Compass className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "Responsive design",
                "SEO-ready structure",
                "Fast loading",
                "Conversion-focused pages",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200/70 bg-slate-50/80 px-3 py-2.5 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <TrendingUp className="h-4 w-4 text-indigo-600" />
                Timeline: 2–4 weeks
              </div>
              <p className="mt-2 text-sm text-slate-600">Designed for startups, local businesses, and ambitious teams that want a polished digital foundation.</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "View Portfolio", value: "portfolio" },
                { label: "See Pricing", value: "pricing" },
                { label: "Get Quote", value: "consultation" },
              ].map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => navigateTo(action.value)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </motion.div>
        );

      case "pricing":
        return (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.05)] backdrop-blur"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Flexible Pricing</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Choose a package that fits your stage.</h3>
              </div>
              <div className="rounded-2xl bg-amber-50 p-2.5 text-amber-600">
                <BadgeDollarSign className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              {[
                { name: "Starter", price: "$1.5k+", features: ["One-page launch", "Fast turnaround", "Email support"], accent: "from-slate-50 to-white" },
                { name: "Business", price: "$3k+", features: ["Custom pages", "SEO setup", "Analytics", "Admin dashboard"], accent: "from-indigo-50 to-violet-50" },
                { name: "Enterprise", price: "Custom", features: ["Advanced automation", "Multi-team workflow", "Priority support"], accent: "from-fuchsia-50 to-indigo-50" },
              ].map((plan) => (
                <div key={plan.name} className={`rounded-[20px] border border-slate-200/70 bg-gradient-to-br ${plan.accent} p-3`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">{plan.name}</p>
                    <p className="text-sm font-semibold text-indigo-600">{plan.price}</p>
                  </div>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "portfolio":
        return (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.05)] backdrop-blur"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Selected Work</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Recent projects built with clarity and performance.</h3>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-2.5 text-emerald-600">
                <FolderKanban className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              {[
                { title: "Modern business site", tech: "React • Tailwind", industry: "Professional services" },
                { title: "Booking platform", tech: "Next.js • Firebase", industry: "Healthcare" },
                { title: "AI-powered support hub", tech: "Node.js • OpenAI", industry: "E-commerce" },
              ].map((project) => (
                <div key={project.title} className="rounded-[20px] border border-slate-200/70 bg-slate-50/80 p-3">
                  <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{project.tech}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{project.industry}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "ai":
        return (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.05)] backdrop-blur"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">AI Solutions</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">Smart assistants that simplify operations.</h3>
              </div>
              <div className="rounded-2xl bg-violet-50 p-2.5 text-violet-600">
                <Bot className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "Instant support",
                "Lead qualification",
                "Automated follow-up",
                "24/7 availability",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200/70 bg-slate-50/80 px-3 py-2.5 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "contact":
        return (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[24px] border border-slate-200/80 bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white shadow-[0_12px_35px_rgba(15,23,42,0.1)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">Contact</p>
                <h3 className="mt-1 text-lg font-semibold">We’re available to discuss your next digital project.</h3>
              </div>
              <div className="rounded-2xl bg-white/10 p-2.5 text-white">
                <Phone className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>Email: hello@aliwebdigital.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>WhatsApp: +1 (555) 123-4567</p>
              <p>Hours: Mon–Fri • 9:00–18:00</p>
            </div>
          </motion.div>
        );

      case "consultation":
        return (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.05)] backdrop-blur"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Book a Consultation</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">A short strategy call can clarify the right next step.</h3>
              </div>
              <div className="rounded-2xl bg-sky-50 p-2.5 text-sky-600">
                <CalendarDays className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 text-sm text-slate-600">
              We’ll review your goals, recommend an approach, and outline a realistic plan for delivery.
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-transparent pb-[env(safe-area-inset-bottom)] sm:h-[720px] sm:w-[430px] sm:rounded-[28px]">
      <div className="h-full w-full overflow-hidden rounded-none border border-slate-200/70 bg-white/90 shadow-[0_30px_90px_rgba(15,23,42,0.22)] backdrop-blur-2xl sm:rounded-[28px]">
        <Header onRefresh={() => window.location.reload()} onClose={closeAssistant} />

        <div className="flex h-[calc(100%-132px)] flex-col bg-[radial-gradient(circle_at_top_left,_rgba(129,140,248,0.16),_transparent_34%),linear-gradient(180deg,rgba(248,250,252,0.96),rgba(255,255,255,0.98))]">
          <div className="border-b border-slate-200/70 bg-white/70 px-3 py-3 backdrop-blur sm:px-4">
            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 text-sm text-slate-500 shadow-inner shadow-slate-100">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && searchResults[0]) {
                    handleSearchSelect(searchResults[0].id);
                  }
                }}
                placeholder="Search anything..."
                className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>

            {searchResults.length > 0 ? (
              <div className="mt-2 space-y-2 rounded-2xl border border-indigo-100 bg-white/90 p-2 shadow-sm">
                {searchResults.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleSearchSelect(entry.id)}
                    className="flex w-full items-start justify-between rounded-xl px-2.5 py-2 text-left transition hover:bg-slate-50"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{highlightText(entry.title)}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{highlightText(entry.message)}</p>
                    </div>
                    <ArrowRight className="mt-0.5 h-4 w-4 text-slate-400" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4">
            <div className="space-y-3 sm:space-y-4">
              {isHomeExperience ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[24px] border border-slate-200/80 bg-gradient-to-br from-white via-indigo-50/70 to-violet-50/70 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">Welcome</p>
                      <h3 className="mt-1 text-lg font-semibold text-slate-900">I’m Ask Ali, your digital consultant.</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">I can help with websites, AI, mobile apps, pricing, portfolio, and booking a consultation.</p>
                    </div>
                    <div className="rounded-2xl bg-white/80 p-2.5 text-indigo-600 shadow-sm">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {homeServices.map((service) => (
                      <OptionCard key={service.id} option={service} onSelect={handleOptionSelect} />
                    ))}
                  </div>
                </motion.div>
              ) : null}

              <div className="sticky top-2 z-10 rounded-2xl border border-slate-200/70 bg-white/85 px-3 py-2.5 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <button type="button" onClick={() => navigateTo("home")} className="rounded-full px-2 py-1 transition hover:bg-slate-100">
                      Home
                    </button>
                    {currentConversation.id !== "home" ? (
                      <>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                        <span className="truncate">{currentConversation.title}</span>
                      </>
                    ) : null}
                  </div>

                  <button type="button" onClick={goBack} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                </div>
              </div>

              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}

              {loading ? <TypingIndicator /> : null}

              {renderServicePanel()}

              {!loading && suggestedOptions.length > 0 && messages.length > 0 && !isLeadCapture ? (
                <div className="rounded-[20px] border border-slate-200/80 bg-white/85 p-3 shadow-[0_10px_30px_rgba(15,23,42,0.04)] backdrop-blur">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Recommended for you
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {suggestedOptions.map((option) => (
                      <OptionCard key={option.id} option={option} onSelect={handleOptionSelect} />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-4 space-y-2.5">
              {isLeadCapture ? (
                <div className="rounded-[20px] border border-slate-200/80 bg-white/90 p-3 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur sm:p-3.5">
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    {currentConversation.title}
                  </label>
                  <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    rows={3}
                    placeholder="Type your answer..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={handleLeadSubmit}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-95"
                  >
                    Send
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
});

export default AssistantWindow;
