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
    habits: [
      {
        id: "habit-1",
        title: "Leer 10 páginas",
        archived: false,
      },
      {
        id: "habit-2",
        title: "Hacer ejercicio",
        archived: false,
      },
      {
        id: "habit-3",
        title: "Meditar",
        archived: true,
      },
    ],

    records: [
      {
        id: "record-1",
        habitId: "habit-1",
        date: "2025-01-10",
      },
      {
        id: "record-2",
        habitId: "habit-1",
        date: "2025-01-11",
      },
      {
        id: "record-3",
        habitId: "habit-2",
        date: "2025-01-11",
      },
    ],

    selectedDate: "2025-01-11",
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
