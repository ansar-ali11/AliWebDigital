import {
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  Bot,
  CalendarDays,
  ChevronRight,
  Compass,
  FolderKanban,
  Phone,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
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
    if (!query) return [];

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
      if (!query) return text;

      const regex = new RegExp(`(${escapeRegExp(query)})`, "ig");
      const parts = text.split(regex);

      return parts.map((part, index) => {
        const isMatch = part.toLowerCase() === query.toLowerCase();
        return (
          <span key={`${part}-${index}`} className={isMatch ? "font-bold text-electric" : ""}>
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
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-navy/5 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Website Development</p>
                <h3 className="mt-1 text-lg font-bold text-navy leading-snug">Professional websites that turn visits into growth.</h3>
              </div>
              <div className="rounded-xl bg-electric/10 p-2.5 text-electric">
                <Compass className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {["Responsive design", "SEO-ready structure", "Fast loading", "Conversion-focused pages"].map((item) => (
                <div key={item} className="rounded-xl border border-navy/5 bg-secondary/30 px-3 py-2.5 text-[13px] font-medium text-navy/70">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-electric/20 bg-electric/[0.03] p-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                <TrendingUp className="h-4 w-4 text-electric" />
                Timeline: 2–4 weeks
              </div>
              <p className="mt-2 text-[13px] text-navy/60 leading-relaxed">Designed for startups, local businesses, and ambitious teams that want a polished digital foundation.</p>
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
                  className="rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[13px] font-semibold text-navy/70 transition hover:border-electric/30 hover:bg-electric/5 hover:text-electric"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </motion.div>
        );

      case "pricing":
        return (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-navy/5 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Flexible Pricing</p>
                <h3 className="mt-1 text-lg font-bold text-navy leading-snug">Choose a package that fits your stage.</h3>
              </div>
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                <BadgeDollarSign className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              {[
                { name: "Starter", price: "$1.5k+", features: ["One-page launch", "Fast turnaround", "Email support"], accent: "bg-secondary/30" },
                { name: "Business", price: "$3k+", features: ["Custom pages", "SEO setup", "Analytics", "Admin dashboard"], accent: "bg-electric/[0.03] border-electric/20" },
                { name: "Enterprise", price: "Custom", features: ["Advanced automation", "Multi-team workflow", "Priority support"], accent: "bg-navy text-white" },
              ].map((plan) => (
                <div key={plan.name} className={`rounded-xl border border-navy/5 p-3 ${plan.accent}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{plan.name}</p>
                    <p className="text-sm font-bold text-electric">{plan.price}</p>
                  </div>
                  <ul className={`mt-2 space-y-1.5 text-[13px] ${plan.name === "Enterprise" ? "text-white/70" : "text-navy/60"}`}>
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className={`h-1.5 w-1.5 rounded-full ${plan.name === "Enterprise" ? "bg-electric" : "bg-navy/20"}`} />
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
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-navy/5 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Selected Work</p>
                <h3 className="mt-1 text-lg font-bold text-navy leading-snug">Recent projects built with clarity and performance.</h3>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <FolderKanban className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              {[
                { title: "Modern business site", tech: "React • Tailwind", industry: "Professional services" },
                { title: "Booking platform", tech: "Next.js • Firebase", industry: "Healthcare" },
                { title: "AI-powered support hub", tech: "Node.js • OpenAI", industry: "E-commerce" },
              ].map((project) => (
                <div key={project.title} className="rounded-xl border border-navy/5 bg-secondary/30 p-3">
                  <p className="text-sm font-bold text-navy">{project.title}</p>
                  <p className="mt-1 text-[13px] text-navy/60">{project.tech}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-navy/40">{project.industry}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "ai":
        return (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-navy/5 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">AI Solutions</p>
                <h3 className="mt-1 text-lg font-bold text-navy leading-snug">Smart assistants that simplify operations.</h3>
              </div>
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                <Bot className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {["Instant support", "Lead qualification", "Automated follow-up", "24/7 availability"].map((item) => (
                <div key={item} className="rounded-xl border border-navy/5 bg-secondary/30 px-3 py-2.5 text-[13px] font-medium text-navy/70">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        );

      case "contact":
        return (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-navy p-5 text-white shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Contact</p>
                <h3 className="mt-1 text-lg font-bold leading-snug">We're available to discuss your next digital project.</h3>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5 text-white">
                <Phone className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 space-y-2 text-[13px] text-white/60">
              <p>Email: aliwebdigital11@gmail.com</p>
              <p>Phone: +91 9502486784</p>
              <p>Location: Kakinada, India</p>
              <p>Hours: Mon–Fri • 9:00–18:00</p>
            </div>
          </motion.div>
        );

      case "consultation":
        return (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-navy/5 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">Book a Consultation</p>
                <h3 className="mt-1 text-lg font-bold text-navy leading-snug">A short strategy call can clarify the right next step.</h3>
              </div>
              <div className="rounded-xl bg-sky-50 p-2.5 text-sky-600">
                <CalendarDays className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-navy/5 bg-secondary/30 p-3 text-[13px] text-navy/60 leading-relaxed">
              We'll review your goals, recommend an approach, and outline a realistic plan for delivery.
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-transparent pb-[env(safe-area-inset-bottom)] sm:h-[720px] sm:w-[430px] sm:rounded-[28px]">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-none border border-navy/10 bg-white shadow-2xl backdrop-blur-2xl sm:rounded-[28px]">
        
        {/* Header */}
        <Header onRefresh={() => window.location.reload()} onClose={closeAssistant} />

        {/* Main Content Area */}
        <div className="flex flex-1 flex-col overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(43,127,255,0.05),_transparent_40%),linear-gradient(180deg,rgba(248,250,252,1),rgba(255,255,255,1))]">
          
          {/* Search Bar */}
          <div className="border-b border-navy/5 bg-white/70 px-4 py-3 backdrop-blur">
            <label className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-secondary/30 px-3 py-2.5 text-sm shadow-inner shadow-navy/[0.02]">
              <Search className="h-4 w-4 text-navy/40" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && searchResults[0]) {
                    handleSearchSelect(searchResults[0].id);
                  }
                }}
                placeholder="Search anything..."
                className="w-full border-none bg-transparent text-[13px] text-navy outline-none placeholder:text-navy/40"
              />
            </label>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="mt-2 space-y-1 rounded-xl border border-electric/20 bg-white p-1.5 shadow-sm">
                {searchResults.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleSearchSelect(entry.id)}
                    className="flex w-full items-start justify-between rounded-lg px-3 py-2 text-left transition hover:bg-secondary/50"
                  >
                    <div>
                      <p className="text-[13px] font-bold text-navy">{highlightText(entry.title)}</p>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-navy/50">{highlightText(entry.message)}</p>
                    </div>
                    <ArrowRight className="mt-0.5 h-4 w-4 text-navy/30" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Chat Area (Scrollable) */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
            <div className="space-y-4">
              
              {/* Home Experience Welcome Card */}
              {isHomeExperience && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-electric/20 bg-gradient-to-br from-white to-electric/[0.03] p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-electric">Welcome</p>
                      <h3 className="mt-1 text-lg font-bold text-navy">I'm Ask Ali, your digital consultant.</h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-navy/60">
                        I can help with websites, AI, mobile apps, pricing, portfolio, and booking a consultation.
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 text-electric shadow-sm border border-navy/5">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {homeServices.map((service) => (
                      <OptionCard key={service.id} option={service} onSelect={handleOptionSelect} />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Breadcrumb Navigation */}
              <div className="sticky top-0 z-10 rounded-xl border border-navy/5 bg-white/90 px-3 py-2 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[13px] font-semibold text-navy/60">
                    <button type="button" onClick={() => navigateTo("home")} className="rounded-md px-2 py-1 transition hover:bg-secondary hover:text-navy">
                      Home
                    </button>
                    {currentConversation.id !== "home" && (
                      <>
                        <ChevronRight className="h-3.5 w-3.5 text-navy/30" />
                        <span className="truncate text-navy">{currentConversation.title}</span>
                      </>
                    )}
                  </div>

                  <button type="button" onClick={goBack} className="inline-flex items-center gap-1.5 rounded-md border border-navy/10 bg-white px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-navy/60 transition hover:bg-secondary hover:text-navy">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                </div>
              </div>

              {/* Messages */}
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}

              {/* Typing Indicator */}
              {loading && <TypingIndicator />}

              {/* Dynamic Service Panel */}
              {renderServicePanel()}

              {/* Recommended Options */}
              {!loading && suggestedOptions.length > 0 && messages.length > 0 && !isLeadCapture && (
                <div className="rounded-2xl border border-navy/5 bg-white p-4 shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40 mb-3">
                    Recommended for you
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {suggestedOptions.map((option) => (
                      <OptionCard key={option.id} option={option} onSelect={handleOptionSelect} />
                    ))}
                  </div>
                </div>
              )}

              {/* Lead Capture Input */}
              {isLeadCapture && (
                <div className="rounded-2xl border border-navy/5 bg-white p-4 shadow-sm">
                  <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-navy/40">
                    {currentConversation.title}
                  </label>
                  <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    rows={3}
                    placeholder="Type your answer..."
                    className="w-full rounded-xl border border-navy/10 bg-secondary/30 px-3 py-2.5 text-[13px] text-navy outline-none transition focus:border-electric focus:bg-white focus:ring-2 focus:ring-electric/20"
                  />
                  <button
                    type="button"
                    onClick={handleLeadSubmit}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-electric px-3.5 py-2.5 text-[13px] font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-navy"
                  >
                    Send
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
});

export default AssistantWindow;