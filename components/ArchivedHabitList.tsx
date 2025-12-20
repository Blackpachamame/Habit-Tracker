import { useAppContext } from "@/context/AppContext";
import { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { ArchivedHabitItem } from "./ArchivedHabitItem";

export function ArchivedHabitList() {
  const { state, actions } = useAppContext();
  const archivedHabits = state.habits.filter((h) => h.archived);
  const [openId, setOpenId] = useState<string | null>(null);

  const handleReactivate = (habitId: string) => {
    actions.habits.toggleArchive(habitId);
    setOpenId(null);
  };

  const handleDelete = (habitId: string) => {
    actions.habits.delete(habitId);
    setOpenId(null);
  };

  return (
    <FlatList
      data={archivedHabits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const isOpen = openId === item.id;

        return (
          <ArchivedHabitItem
            habit={item}
            isOpen={isOpen}
            onOpen={() => setOpenId(item.id)}
            onClose={() => setOpenId(null)}
            onReactivate={handleReactivate}
            onDelete={handleDelete}
          />
        );
      }}
      ListEmptyComponent={
        <View className="flex-1 items-center justify-center py-8">
          <Text className="text-gray-400">Aún no tenés hábitos archivados</Text>
        </View>
      }
    />
  );
}
