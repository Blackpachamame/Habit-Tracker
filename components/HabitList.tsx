import { useAppContext } from "@/context/AppContext";
import { hasRecord } from "@/utils/records";
import { FlatList, Text, View } from "react-native";
import { HabitItem } from "./HabitItem";

export function HabitList() {
  const {
    state: { habits, records, selectedDate },
    actions,
  } = useAppContext();

  const activeHabits = habits.filter((h) => !h.archived);

  return (
    <FlatList
      data={activeHabits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const completed = hasRecord(records, item.id, selectedDate);

        return (
          <HabitItem
            habit={item}
            completed={completed}
            onToggle={() => actions.records.toggle(item.id, selectedDate)}
          />
        );
      }}
      ListEmptyComponent={
        <View className="flex-1 items-center justify-center py-8">
          <Text className="text-gray-400">Aún no tenés hábitos</Text>
        </View>
      }
    />
  );
}
