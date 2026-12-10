// =========================
// Basic Option Card
// =========================
export interface AssistantOption {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  next?: string;
  action?: "navigate" | "link" | "contact" | "quote";
}

// =========================
// Chat Message
// =========================
export interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  timestamp: number;
  options?: AssistantOption[];
}

// =========================
// Conversation Node
// =========================
export interface ConversationNode {
  id: string;
  title: string;
  message: string;
  options: AssistantOption[];
}

// =========================
// Assistant State
// =========================
export interface AssistantState {
  isOpen: boolean;
  currentNode: string;
  messages: ChatMessage[];
  loading: boolean;
}

// =========================
// Category
// =========================
export interface Category {
  id: string;
  title: string;
  icon: string;
}

// =========================
// Lead
// =========================
export interface Lead {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  businessName: string;
  projectType: string;
  estimatedBudget: string;
  projectDescription: string;
  source: string;
  createdAt: string;
}
