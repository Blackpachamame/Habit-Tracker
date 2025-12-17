import { DailyRecord, Habit } from "@/models";
import { hasRecord } from "@/utils/records";
import { AppAction, AppState } from "./appReducer";

type AddHabitInput = {
  title: string;
};

export function addHabit(dispatch: React.Dispatch<any>, data: AddHabitInput) {
  const title = data.title.trim();

  if (!title) return;

  const habit: Habit = {
    id: crypto.randomUUID(),
    title,
    archived: false,
  };

  dispatch({
    type: "ADD_HABIT",
    payload: habit,
  });
}

export function addRecord(
  dispatch: React.Dispatch<any>,
  records: DailyRecord[],
  data: { habitId: string; date: string }
) {
  if (hasRecord(records, data.habitId, data.date)) {
    return;
  }

  const record: DailyRecord = {
    id: crypto.randomUUID(),
    habitId: data.habitId,
    date: data.date,
  };

  dispatch({
    type: "ADD_RECORD",
    payload: record,
  });
}

export function toggleRecord(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string,
  date: string
) {
  const exists = hasRecord(state.records, habitId, date);

  if (exists) {
    dispatch({
      type: "DELETE_RECORD",
      payload: { habitId, date },
    });
    return;
  }

  const record: DailyRecord = {
    id: crypto.randomUUID(),
    habitId,
    date,
  };

  dispatch({
    type: "ADD_RECORD",
    payload: record,
  });
}

export function updateHabit(
  state: AppState,
  dispatch: React.Dispatch<AppAction>,
  habitId: string,
  changes: Partial<Habit>
) {
  const habit = state.habits.find((h) => h.id === habitId);
  if (!habit) return;

  const updatedHabit: Habit = {
    ...habit,
    ...changes,
  };

  dispatch({
    type: "UPDATE_HABIT",
    payload: updatedHabit,
  });
}

export function deleteHabit(state: AppState, dispatch: React.Dispatch<AppAction>, habitId: string) {
  dispatch({
    type: "DELETE_HABIT",
    payload: habitId,
  });

  dispatch({
    type: "DELETE_RECORDS_BY_HABIT",
    payload: habitId,
  });
}
