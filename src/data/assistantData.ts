import type { ConversationNode } from "../types/assistant";

export const assistantData: Record<string, ConversationNode> = {
  home: {
    id: "home",
    title: "Home",
    message:
      "👋 Welcome to AliWebDigital!\n\nI'm your virtual assistant. How can I help you today?",
    options: [
      {
        id: "website",
        title: "🌐 Website Development",
        next: "website",
      },
      {
        id: "mobile-apps",
        title: "📱 Mobile Apps",
        next: "mobile-apps",
      },
      {
        id: "ai",
        title: "🤖 AI Chatbots",
        next: "ai",
      },
      {
        id: "pricing",
        title: "💰 Pricing",
        next: "pricing",
      },
      {
        id: "portfolio",
        title: "📁 Portfolio",
        next: "portfolio",
      },
      {
        id: "contact",
        title: "📞 Contact Us",
        next: "contact",
      },
      {
        id: "consultation",
        title: "📅 Book Consultation",
        next: "consultation",
      },
      {
        id: "faq",
        title: "❓ Frequently Asked Questions",
        next: "faq",
      },
    ],
  },

  website: {
    id: "website",
    title: "Website Development",
    message:
      "We build professional, fast and responsive websites for businesses.\n\nWhat would you like to know?",
    options: [
      {
        id: "website-types",
        title: "Types of Websites",
      },
      {
        id: "quote-website",
        title: "Get Free Quote",
        description: "Tell us about your website project.",
        action: "quote",
      },
      {
        id: "website-process",
        title: "Development Process",
      },
      {
        id: "website-features",
        title: "Features Included",
      },
      {
        id: "website-tech",
        title: "Technologies Used",
      },
      {
        id: "website-maintenance",
        title: "Maintenance",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  ai: {
    id: "ai",
    title: "AI Chatbots",
    message:
      "We develop intelligent AI assistants and business automation solutions.",
    options: [
      {
        id: "ai-features",
        title: "AI Chatbot Features",
      },
      {
        id: "quote-ai",
        title: "Get Free Quote",
        description: "We can scope your AI solution.",
        action: "quote",
      },
      {
        id: "ai-benefits",
        title: "Benefits",
      },
      {
        id: "ai-demo",
        title: "Request Demo",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  pricing: {
    id: "pricing",
    title: "Pricing",
    message: "Choose the service you'd like pricing information for.",
    options: [
      {
        id: "price-business",
        title: "Business Website",
      },
      {
        id: "price-ecommerce",
        title: "E-Commerce Website",
      },
      {
        id: "price-chatbot",
        title: "AI Chatbot",
      },
      {
        id: "price-custom",
        title: "Custom Software",
      },
      {
        id: "quote-pricing",
        title: "Book Free Consultation",
        description: "Get a tailored estimate.",
        action: "quote",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  "mobile-apps": {
    id: "mobile-apps",
    title: "Mobile Apps",
    message:
      "We design and build mobile experiences for startups and established businesses.\n\nWhat would you like to explore?",
    options: [
      {
        id: "mobile-apps-types",
        title: "App Types",
      },
      {
        id: "quote-mobile",
        title: "Talk to an Expert",
        description: "Discuss your app idea.",
        action: "quote",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  portfolio: {
    id: "portfolio",
    title: "Portfolio",
    message:
      "Explore some of our recent projects and successful client solutions.",
    options: [
      {
        id: "view-projects",
        title: "View Projects",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  contact: {
    id: "contact",
    title: "Contact",
    message:
      "You can reach us via email, phone, or WhatsApp. We'd love to discuss your project.",
    options: [
      {
        id: "email",
        title: "Email Us",
      },
      {
        id: "quote-contact",
        title: "Request Callback",
        description: "Share your details and we will call you back.",
        action: "quote",
      },
      {
        id: "whatsapp",
        title: "WhatsApp",
      },
      {
        id: "call",
        title: "Call Us",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  consultation: {
    id: "consultation",
    title: "Book Consultation",
    message:
      "Schedule a free consultation with our team to discuss your project requirements.",
    options: [
      {
        id: "book-call",
        title: "Book a Call",
      },
      {
        id: "quote-consultation",
        title: "Book Free Consultation",
        description: "Let us review your project needs.",
        action: "quote",
      },
      {
        id: "book-meeting",
        title: "Google Meet",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },

  faq: {
    id: "faq",
    title: "Frequently Asked Questions",
    message: "Here are some common questions from our customers.",
    options: [
      {
        id: "faq-payment",
        title: "Payment Methods",
      },
      {
        id: "faq-hosting",
        title: "Hosting",
      },
      {
        id: "faq-support",
        title: "Support",
      },
      {
        id: "back-home",
        title: "⬅ Back",
        next: "home",
      },
    ],
  },
};

export default assistantData;
