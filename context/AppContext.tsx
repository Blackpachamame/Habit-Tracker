import { createContext, ReactNode, useContext, useMemo, useReducer } from "react";
import { createAppActions } from "./appActionBindings";
import { appReducer, AppState } from "./appReducer";

type AppContextValue = {
  state: AppState;
  actions: ReturnType<typeof createAppActions>;
};

const AppContext = createContext<AppContextValue | null>(null);

function makeInitialState(): AppState {
  return {
    habits: [],
    records: [],
    // YYYY-MM-DD para evitar validaciones innecesarias en la UI
    selectedDate: new Date().toISOString().slice(0, 10),
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  // lazy init para que la fecha se calcule sólo en la primera renderización
  const [state, dispatch] = useReducer(
    appReducer,
    undefined as unknown as AppState,
    makeInitialState
  );

  const actions = useMemo(() => createAppActions(state, dispatch), [state, dispatch]);

  // Memoizamos el value para evitar re-renders innecesarios en consumidores
  const value = useMemo(() => ({ state, actions }), [state, actions]);

  return <AppContext value={value}>{children}</AppContext>;
}

/**
 * Hook público para consumir el contexto.
 * Lanza un error claro si se usa fuera del provider.
 */
export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
