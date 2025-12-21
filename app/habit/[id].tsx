import { HabitHistory } from "@/components/HabitHistory";
import { useAppContext } from "@/context/AppContext";
import { getHabitHistory } from "@/utils/records";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useAppContext();

  const habit = state.habits.find((h) => h.id === id);

  if (!habit) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-400">Hábito no encontrado</Text>
      </View>
    );
  }

  const habitRecords = getHabitHistory(state.records, habit.id);

  return (
    <View className="flex-1 p-4 gap-4">
      <Text className="text-2xl">{habit.title}</Text>

      <View className="self-start px-3 py-1 rounded-full bg-gray-200">
        <Text className="text-xs text-gray-700">{habit.archived ? "Archivado" : "Activo"}</Text>
      </View>

      <View className="gap-2">
        <Text className="text-lg">Historial</Text>
        <HabitHistory records={habitRecords} />
      </View>
    </View>
  );
}
