import { DailyRecord, Habit } from "@/models";
import { hasRecord } from "@/utils/records";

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
