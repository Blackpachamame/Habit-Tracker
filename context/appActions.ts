import { DailyRecord, Habit } from "@/models";
import { hasRecord } from "@/utils/records";
import { AppAction, AppState } from "./appReducer";

/* ---------- Habits ---------- */
type AddHabitInput = {
  title: string;
};

export function addHabit(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  data: AddHabitInput
): boolean {
  const normalizedTitle = data.title.trim().toLowerCase();

  if (!normalizedTitle) return false;

  const exists = state.habits.some((h) => !h.archived && h.title.toLowerCase() === normalizedTitle);

  if (exists) return false;

  const habit: Habit = {
    id: crypto.randomUUID(),
    title: data.title.trim(),
    archived: false,
  };

  dispatch({
    type: "ADD_HABIT",
    payload: habit,
  });

  return true;
}

export function updateHabit(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string,
  changes: Partial<Habit>
): boolean {
  const habit = state.habits.find((h) => h.id === habitId);
  if (!habit) return false;

  dispatch({
    type: "UPDATE_HABIT",
    payload: { ...habit, ...changes },
  });

  return true;
}

export function toggleHabitArchive(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string
): boolean {
  const habit = state.habits.find((h) => h.id === habitId);
  if (!habit) return false;

  return updateHabit(state, dispatch, habitId, {
    archived: !habit.archived,
  });
}

export function deleteHabit(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string
): boolean {
  dispatch({
    type: "DELETE_HABIT",
    payload: habitId,
  });

  dispatch({
    type: "DELETE_RECORDS_BY_HABIT",
    payload: habitId,
  });

  return true;
}

/* ---------- Records ---------- */
export function addRecord(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string,
  date: string
): boolean {
  if (hasRecord(state.records, habitId, date)) return false;

  const record: DailyRecord = {
    id: crypto.randomUUID(),
    habitId,
    date,
  };

  dispatch({ type: "ADD_RECORD", payload: record });
  return true;
}

export function toggleRecord(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string,
  date: string
): boolean {
  const exists = hasRecord(state.records, habitId, date);

  if (exists) {
    dispatch({
      type: "DELETE_RECORD",
      payload: { habitId, date },
    });
    return true;
  }

  return addRecord(state, dispatch, habitId, date);
}

/* ---------- SelectedDate ---------- */
export function setSelectedDate(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  date: string
): boolean {
  const isValidFormat = /^\d{4}-\d{2}-\d{2}$/.test(date);

  if (!isValidFormat) return false;

  dispatch({
    type: "SET_SELECTED_DATE",
    payload: date,
  });

  return true;
}
