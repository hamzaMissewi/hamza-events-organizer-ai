"use client";

// Zustand doesn't require a traditional provider like Redux
// The store can be used directly in components
// However, we can create a context provider for future extensibility

export function ZustandProvider({ children }) {
  // Zustand stores work without a provider
  // This component is for future extensibility and consistency
  return <>{children}</>;
}

// Export a hook for easy access to the store
export { useAIEventCreatorStore } from "@/lib/store";
