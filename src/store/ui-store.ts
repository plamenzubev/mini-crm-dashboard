import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface UiState {
  theme: Theme;
  toggleTheme: () => void;
  isAuthenticated: boolean;
  userEmail: string | null;
  login: (email: string) => void;
  logout: () => void;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      theme: "light",
      toggleTheme: () => set({ theme: get().theme === "light" ? "dark" : "light" }),
      isAuthenticated: false,
      userEmail: null,
      login: (email: string) => set({ isAuthenticated: true, userEmail: email }),
      logout: () => set({ isAuthenticated: false, userEmail: null }),
      hasHydrated: false,
      setHasHydrated: (value: boolean) => set({ hasHydrated: value }),
    }),
    {
      name: "mini-crm-ui",
      partialize: (state) => ({
        theme: state.theme,
        isAuthenticated: state.isAuthenticated,
        userEmail: state.userEmail,
      }),
    }
  )
);

// Set up once the store itself is fully constructed, so this never races with
// create()'s own synchronous rehydration pass (that race is what caused a
// silent, permanently-blank dashboard in production builds - see commit history).
// The `.persist` namespace only exists in the browser (there's no storage to
// rehydrate from during server-side prerendering), so guard for that too.
if (typeof window !== "undefined") {
  useUiStore.persist.onFinishHydration(() => {
    useUiStore.getState().setHasHydrated(true);
  });
  if (useUiStore.persist.hasHydrated()) {
    useUiStore.setState({ hasHydrated: true });
  }
}
