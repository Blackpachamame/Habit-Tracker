import { HabitList } from "@/components/HabitList";
import { View } from "react-native";

export default function TodayScreen() {
  return (
    <View className="flex-1 p-2">
      <HabitList />
    </View>
  );
}
