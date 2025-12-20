import { ArchivedHabitList } from "@/components/ArchivedHabitList";
import { View } from "react-native";

export const options = {
  title: "Archivados",
};

export default function ArchivedScreen() {
  return (
    <View className="flex-1 p-2">
      <ArchivedHabitList />
    </View>
  );
}
