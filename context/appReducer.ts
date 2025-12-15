import { DailyRecord, Habit } from "@/models";

export type AppState = {
  habits: Habit[];
  records: DailyRecord[];
  selectedDate: string;
};

export type AppAction =
  | { type: "SET_SELECTED_DATE"; payload: { date: string } }
  | { type: "ADD_HABIT"; payload: Habit }
  | { type: "UPDATE_HABIT"; payload: Habit }
  | { type: "ARCHIVE_HABIT"; payload: { habitId: string } }
  | { type: "PAUSE_HABIT"; payload: { habitId: string } }
  | { type: "DELETE_HABIT"; payload: { habitId: string } }
  | { type: "ADD_RECORD"; payload: DailyRecord };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_SELECTED_DATE":
      return {
        ...state,
        selectedDate: action.payload.date,
      };

    case "ADD_HABIT":
      return {
        ...state,
        habits: [...state.habits, action.payload],
      };

    case "ADD_RECORD":
      return {
        ...state,
        records: [...state.records, action.payload],
      };

    case "UPDATE_HABIT":
    case "ARCHIVE_HABIT":
    case "PAUSE_HABIT":
    case "DELETE_HABIT":
      return state; // acciones declaradas, aún no implementadas

    default:
      return state;
  }
}
