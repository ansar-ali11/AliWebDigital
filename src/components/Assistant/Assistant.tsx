import { AnimatePresence, motion } from "framer-motion";
import React, { memo } from "react";
import { AssistantButton, AssistantWindow } from ".";
import { useAssistant } from "../../hooks/useAssistant";

// =========================
// Controller / Orchestrator
// =========================
export const Assistant: React.FC = () => {
  const {
    isOpen,
    toggleAssistant,
    messages,
    currentConversation,
    navigateTo,
    goBack,
    loading,
    closeAssistant,
  } = useAssistant();

  return (
    <div className="fixed bottom-3 right-3 z-[60] sm:bottom-6 sm:right-6">
      {/* =========================
      // Assistant trigger button
      // ========================= */}
      <AssistantButton isOpen={isOpen} toggleAssistant={toggleAssistant} />

      {/* =========================
      // Assistant window
      // ========================= */}
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="assistant-window"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-[70] sm:static sm:inset-auto sm:mt-3 sm:w-[430px]"
          >
            <AssistantWindow
              isOpen={isOpen}
              messages={messages}
              currentConversation={currentConversation}
              navigateTo={navigateTo}
              goBack={goBack}
              loading={loading}
              closeAssistant={closeAssistant}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default memo(Assistant);
