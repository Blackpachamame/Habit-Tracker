import {
  addHabit,
  deleteHabit,
  setSelectedDate,
  toggleHabitArchive,
  toggleRecord,
  updateHabit,
} from "./appActions";
import { AppAction, AppState } from "./appReducer";

export function createAppActions(state: AppState, dispatch: React.Dispatch<AppAction>) {
  return {
    habits: {
      add: (title: string) => addHabit(state, dispatch, { title }),

      update: (habitId: string, changes: Partial<{ title: string; archived: boolean }>) =>
        updateHabit(state, dispatch, habitId, changes),

      toggleArchive: (habitId: string) => toggleHabitArchive(state, dispatch, habitId),

      delete: (habitId: string) => deleteHabit(state, dispatch, habitId),
    },

    records: {
      toggle: (habitId: string, date: string) => toggleRecord(state, dispatch, habitId, date),
    },

    date: {
      set: (date: string) => setSelectedDate(state, dispatch, date),
    },
  };
}
