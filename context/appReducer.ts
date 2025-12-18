import { DailyRecord, Habit } from "@/models";

export type AppState = {
  habits: Habit[];
  records: DailyRecord[];
  selectedDate: string;
};

export type AppAction =
  | { type: "SET_SELECTED_DATE"; payload: string }
  | { type: "ADD_HABIT"; payload: Habit }
  | { type: "UPDATE_HABIT"; payload: Habit }
  | { type: "DELETE_HABIT"; payload: string }
  | { type: "DELETE_RECORDS_BY_HABIT"; payload: string }
  | { type: "ADD_RECORD"; payload: DailyRecord }
  | { type: "DELETE_RECORD"; payload: { habitId: string; date: string } };

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_SELECTED_DATE":
      return {
        ...state,
        selectedDate: action.payload,
      };

    case "ADD_HABIT":
      return {
        ...state,
        habits: [...state.habits, action.payload],
      };

    case "UPDATE_HABIT":
      return {
        ...state,
        habits: state.habits.map((h) => (h.id === action.payload.id ? action.payload : h)),
      };

    case "DELETE_HABIT":
      return {
        ...state,
        habits: state.habits.filter((h) => h.id !== action.payload),
      };

    case "ADD_RECORD":
      return {
        ...state,
        records: [...state.records, action.payload],
      };

    case "DELETE_RECORD":
      return {
        ...state,
        records: state.records.filter(
          (r) => !(r.habitId === action.payload.habitId && r.date === action.payload.date)
        ),
      };

    case "DELETE_RECORDS_BY_HABIT":
      return {
        ...state,
        records: state.records.filter((r) => r.habitId !== action.payload),
      };

    default:
      return state;
  }
}
