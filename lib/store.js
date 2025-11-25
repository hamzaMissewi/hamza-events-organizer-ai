import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAIEventCreatorStore = create(
  persist(
    (set, get) => ({
      // Modal state
      isOpen: false,

      // Prompt state
      prompt: "",

      // UI state
      loading: false,
      enhancing: false,
      showEnhanceButton: false,
      enhanceButtonUsed: false,

      // Actions
      setIsOpen: (isOpen) => set({ isOpen }),

      setPrompt: (prompt) => set({ prompt }),

      setLoading: (loading) => set({ loading }),

      setEnhancing: (enhancing) => set({ enhancing }),

      setShowEnhanceButton: (showEnhanceButton) => set({ showEnhanceButton }),

      setEnhanceButtonUsed: (enhanceButtonUsed) => set({ enhanceButtonUsed }),

      // Reset state (for new sessions)
      resetState: () =>
        set({
          isOpen: false,
          prompt: "",
          loading: false,
          enhancing: false,
          showEnhanceButton: false,
          enhanceButtonUsed: false,
        }),

      // Reset for next generation (keep prompt)
      resetForNextGeneration: () =>
        set({
          loading: false,
          enhancing: false,
          showEnhanceButton: false,
          enhanceButtonUsed: false,
        }),

      // Close modal and reset
      closeModal: () =>
        set({
          isOpen: false,
          loading: false,
          enhancing: false,
          showEnhanceButton: false,
          enhanceButtonUsed: false,
        }),
    }),
    {
      name: "ai-event-creator-storage",
      // Only persist these fields
      partialize: (state) => ({
        isOpen: state.isOpen,
        prompt: state.prompt,
        enhanceButtonUsed: state.enhanceButtonUsed,
      }),
    }
  )
);

export { useAIEventCreatorStore };
