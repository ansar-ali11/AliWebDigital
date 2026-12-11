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
      
      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeAssistant}
            className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-[65] sm:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Assistant Trigger Button */}
      <div className="relative z-[70]">
        <AssistantButton isOpen={isOpen} toggleAssistant={toggleAssistant} />
      </div>

      {/* Assistant Window */}
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="assistant-window"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ 
              type: "spring", 
              stiffness: 400, 
              damping: 30,
              mass: 0.8 
            }}
            className="fixed inset-x-0 bottom-0 z-[70] w-full h-[85dvh] sm:h-auto sm:static sm:inset-auto sm:mt-4 sm:w-[440px] sm:max-h-[85vh] flex flex-col"
          >
            {/* Window Container */}
            <div className="relative flex flex-col w-full h-full bg-white sm:bg-transparent rounded-t-3xl sm:rounded-none shadow-2xl sm:shadow-none overflow-hidden">
              
              {/* Mobile Drag Indicator Handle */}
              <div className="flex justify-center py-3 sm:hidden bg-white">
                <div className="w-12 h-1.5 rounded-full bg-navy/10" />
              </div>

              {/* The Actual Chat Window */}
              <div className="flex-1 overflow-hidden sm:h-full sm:max-h-[85vh] sm:rounded-2xl sm:shadow-2xl sm:border sm:border-navy/10 sm:bg-white">
                <AssistantWindow
                  isOpen={isOpen}
                  messages={messages}
                  currentConversation={currentConversation}
                  navigateTo={navigateTo}
                  goBack={goBack}
                  loading={loading}
                  closeAssistant={closeAssistant}
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default memo(Assistant);