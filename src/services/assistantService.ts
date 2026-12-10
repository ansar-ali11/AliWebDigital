import type { Lead } from "../types/assistant";

export const assistantService = {
  getInitialMessage: () => "Hello! How can I assist you today?",

  saveLead: async (lead: Lead) => {
    return {
      success: true,
      lead,
    };
  },
};

export default assistantService;
