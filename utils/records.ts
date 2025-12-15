import { DailyRecord } from "@/models";

export function hasRecord(records: DailyRecord[], habitId: string, date: string) {
  return records.some((r) => r.habitId === habitId && r.date === date);
}
