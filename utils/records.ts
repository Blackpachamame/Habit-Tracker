import { DailyRecord } from "@/models";

export function hasRecord(records: DailyRecord[], habitId: string, date: string) {
  return records.some((r) => r.habitId === habitId && r.date === date);
}

export function getHabitHistory(records: DailyRecord[], habitId: string): DailyRecord[] {
  return records.filter((r) => r.habitId === habitId).sort((a, b) => b.date.localeCompare(a.date)); // más reciente primero
}
