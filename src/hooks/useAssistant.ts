import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { assistantData } from "../data/assistantData";
import { assistantService } from "../services/assistantService";
import type {
  AssistantState,
  ChatMessage,
  ConversationNode,
  Lead,
} from "../types/assistant";

const createMessageId = (prefix: string): string =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const createWelcomeMessage = (): ChatMessage => ({
  id: "welcome",
  sender: "assistant",
  text: "Welcome to AliWebDigital.",
  timestamp: Date.now(),
});

const createInitialState = (): AssistantState => ({
  isOpen: false,
  currentNode: "home",
  messages: [createWelcomeMessage()],
  loading: false,
});

const userMessageForSelection = (title: string): ChatMessage => ({
  id: createMessageId("user"),
  sender: "user",
  text: title,
  timestamp: Date.now(),
});

type LeadField = keyof Pick<
  Lead,
  | "name"
  | "email"
  | "phoneNumber"
  | "businessName"
  | "projectType"
  | "estimatedBudget"
  | "projectDescription"
>;

interface LeadCaptureState {
  active: boolean;
  field: LeadField;
  question: string;
  lead: Partial<Lead>;
}

const leadFieldMeta: Record<
  LeadField,
  {
    label: string;
    question: string;
    validate: (value: string) => boolean;
    error: string;
  }
> = {
  name: {
    label: "Name",
    question: "Great! What is your name?",
    validate: (value) => value.trim().length >= 2,
    error: "Please enter a valid name.",
  },
  email: {
    label: "Email",
    question: "Perfect. What is your email address?",
    validate: (value) => /.+@.+\..+/.test(value.trim()),
    error: "Please enter a valid email address.",
  },
  phoneNumber: {
    label: "Phone Number",
    question: "Thanks. What phone number should we reach you on?",
    validate: (value) => value.replace(/\D/g, "").length >= 7,
    error: "Please enter a valid phone number.",
  },
  businessName: {
    label: "Business Name",
    question: "What is the name of your business or organization?",
    validate: (value) => value.trim().length >= 2,
    error: "Please enter your business name.",
  },
  projectType: {
    label: "Project Type",
    question: "What kind of project are you planning?",
    validate: (value) => value.trim().length >= 2,
    error: "Please describe the project type.",
  },
  estimatedBudget: {
    label: "Estimated Budget",
    question: "What is your estimated budget range?",
    validate: (value) => value.trim().length >= 2,
    error: "Please share your estimated budget.",
  },
  projectDescription: {
    label: "Project Description",
    question: "Lastly, please describe your project briefly.",
    validate: (value) => value.trim().length >= 10,
    error: "Please give us a bit more detail about the project.",
  },
};

const createLeadConversation = (
  leadCapture: LeadCaptureState,
): ConversationNode => ({
  id: `lead:${leadCapture.field}`,
  title: leadFieldMeta[leadCapture.field].label,
  message: leadCapture.question,
  options: [],
});

export const useAssistant = () => {
  // =========================
  // Core assistant state
  // =========================
  const [assistantState, setAssistantState] =
    useState<AssistantState>(createInitialState);
  const [history, setHistory] = useState<string[]>([]);
  const [leadCapture, setLeadCapture] = useState<LeadCaptureState | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const { isOpen, currentNode, messages, loading } = assistantState;

  // =========================
  // Current conversation node
  // =========================
  const currentConversation = useMemo<ConversationNode>(() => {
    if (leadCapture?.active) {
      return createLeadConversation(leadCapture);
    }

    return assistantData[currentNode] ?? assistantData.home;
  }, [currentNode, leadCapture]);

  // =========================
  // Visibility controls
  // =========================
  const clearPendingReply = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingReply();
    };
  }, [clearPendingReply]);

  const openAssistant = useCallback(() => {
    setAssistantState((prev) => ({ ...prev, isOpen: true }));
  }, []);

  const closeAssistant = useCallback(() => {
    setAssistantState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const toggleAssistant = useCallback(() => {
    setAssistantState((prev) => ({ ...prev, isOpen: !prev.isOpen }));
  }, []);

  // =========================
  // Navigation logic
  // =========================
  const navigateTo = useCallback(
    (nodeId: string) => {
      if (loading) return;

      if (nodeId.startsWith("lead:")) {
        const [, field, rawValue] = nodeId.split(":");
        const normalizedField = field as LeadField;
        const value = rawValue?.trim() ?? "";
        const fieldMeta = leadFieldMeta[normalizedField];

        if (!fieldMeta) {
          return;
        }

        const userMessage: ChatMessage = {
          id: createMessageId("user"),
          sender: "user",
          text: value,
          timestamp: Date.now(),
        };

        setAssistantState((prev) => ({
          ...prev,
          messages: [...prev.messages, userMessage],
          loading: true,
        }));

        setLeadCapture((prev) => {
          if (!prev) {
            return null;
          }

          const nextLead = {
            ...prev.lead,
            [normalizedField]: value,
          } as Partial<Lead>;

          if (!fieldMeta.validate(value)) {
            const errorMessage: ChatMessage = {
              id: createMessageId("assistant"),
              sender: "assistant",
              text: fieldMeta.error,
              timestamp: Date.now() + 1,
            };

            setAssistantState((current) => ({
              ...current,
              messages: [...current.messages, errorMessage],
              loading: false,
            }));

            return {
              ...prev,
              lead: nextLead,
            };
          }

          const nextFieldOrder: LeadField[] = [
            "name",
            "email",
            "phoneNumber",
            "businessName",
            "projectType",
            "estimatedBudget",
            "projectDescription",
          ];
          const currentIndex = nextFieldOrder.indexOf(prev.field);
          const nextField = nextFieldOrder[currentIndex + 1];

          if (!nextField) {
            const completedLead: Lead = {
              id: createMessageId("lead"),
              name: nextLead.name ?? "",
              email: nextLead.email ?? "",
              phoneNumber: nextLead.phoneNumber ?? "",
              businessName: nextLead.businessName ?? "",
              projectType: nextLead.projectType ?? "",
              estimatedBudget: nextLead.estimatedBudget ?? "",
              projectDescription: nextLead.projectDescription ?? "",
              source: currentNode || "assistant",
              createdAt: new Date().toISOString(),
            };

            void assistantService.saveLead(completedLead);

            const completionMessage: ChatMessage = {
              id: createMessageId("assistant"),
              sender: "assistant",
              text: "Perfect — thank you. We’ve captured your details and will follow up shortly.",
              timestamp: Date.now() + 2,
            };

            setAssistantState((current) => ({
              ...current,
              currentNode: "home",
              messages: [...current.messages, completionMessage],
              loading: false,
            }));

            return null;
          }

          const nextQuestion = leadFieldMeta[nextField].question;
          const nextMessage: ChatMessage = {
            id: createMessageId("assistant"),
            sender: "assistant",
            text: nextQuestion,
            timestamp: Date.now() + 2,
          };

          setAssistantState((current) => ({
            ...current,
            messages: [...current.messages, nextMessage],
            loading: false,
          }));

          return {
            active: true,
            field: nextField,
            question: nextQuestion,
            lead: nextLead,
          };
        });

        return;
      }

      const safeNodeId = assistantData[nodeId] ? nodeId : "home";
      const targetNode = assistantData[safeNodeId] ?? assistantData.home;

      const selectedOption = currentConversation.options.find(
        (option) => option.next === safeNodeId || option.id === safeNodeId,
      );

      if (selectedOption?.action === "quote") {
        const firstField: LeadField = "name";
        const question = leadFieldMeta[firstField].question;
        const initialLeadMessage: ChatMessage = {
          id: createMessageId("assistant"),
          sender: "assistant",
          text: question,
          timestamp: Date.now() + 1,
        };

        clearPendingReply();
        setHistory((prev) => [...prev, currentNode]);
        setLeadCapture({
          active: true,
          field: firstField,
          question,
          lead: {},
        });
        setAssistantState((prev) => ({
          ...prev,
          currentNode: "home",
          messages: [
            ...prev.messages,
            userMessageForSelection(selectedOption.title),
          ],
          loading: true,
        }));

        timeoutRef.current = window.setTimeout(() => {
          setAssistantState((prev) => ({
            ...prev,
            messages: [...prev.messages, initialLeadMessage],
            loading: false,
          }));
          timeoutRef.current = null;
        }, 600);

        return;
      }

      const userMessage: ChatMessage = {
        id: createMessageId("user"),
        sender: "user",
        text: selectedOption?.title ?? targetNode.title,
        timestamp: Date.now(),
      };

      const assistantReply: ChatMessage = {
        id: createMessageId("assistant"),
        sender: "assistant",
        text: targetNode.message,
        timestamp: Date.now() + 1,
      };

      clearPendingReply();
      setHistory((prev) => [...prev, currentNode]);

      setAssistantState((prev) => ({
        ...prev,
        currentNode: safeNodeId,
        messages: [...prev.messages, userMessage],
        loading: true,
      }));

      timeoutRef.current = window.setTimeout(() => {
        setAssistantState((prev) => ({
          ...prev,
          messages: [...prev.messages, assistantReply],
          loading: false,
        }));
        timeoutRef.current = null;
      }, 600);
    },
    [clearPendingReply, currentConversation.options, currentNode, loading],
  );

  // =========================
  // Back navigation
  // =========================
  const goBack = useCallback(() => {
    if (leadCapture?.active) {
      setLeadCapture(null);
      setAssistantState((current) => ({
        ...current,
        currentNode: "home",
        loading: false,
      }));
      return;
    }

    setHistory((prev) => {
      if (prev.length === 0) return prev;

      const previousNode = prev[prev.length - 1];

      setAssistantState((current) => ({
        ...current,
        currentNode: previousNode,
        loading: false,
      }));

      return prev.slice(0, -1);
    });
  }, [leadCapture]);

  // =========================
  // Reset conversation
  // =========================
  const resetConversation = useCallback(() => {
    clearPendingReply();
    setHistory([]);
    setLeadCapture(null);
    setAssistantState({
      isOpen: true,
      currentNode: "home",
      messages: [createWelcomeMessage()],
      loading: false,
    });
  }, [clearPendingReply]);

  return {
    isOpen,
    openAssistant,
    closeAssistant,
    toggleAssistant,
    messages,
    currentConversation,
    navigateTo,
    goBack,
    resetConversation,
    loading,
    history,
  };
};

export default useAssistant;
