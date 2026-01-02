import { useAppContext } from "@/context/AppContext";
import { Habit } from "@/models";
import { hasRecord } from "@/utils/records";
import { useState } from "react";
import { FlatList, Text, View } from "react-native";
import { HabitActionsModal } from "./HabitActionsModal";
import { HabitItem } from "./HabitItem";

export function HabitList() {
  const {
    state: { habits, records, selectedDate },
    actions,
  } = useAppContext();
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const activeHabits = habits.filter((h) => !h.archived);

  function handleOpenActions(habitId: string) {
    setSelectedHabitId(habitId);
  }

  function getActionsForHabit(habit: Habit) {
    if (habit.archived) {
      return {
        primary: {
          label: "Restaurar",
          onPress: () => actions.habits.update(habit.id, { archived: false }),
        },
        secondary: {
          label: "Eliminar",
          onPress: () => actions.habits.delete(habit.id),
        },
      };
    }

    return {
      primary: {
        label: "Archivar",
        onPress: () => actions.habits.update(habit.id, { archived: true }),
      },
      secondary: {
        label: "Eliminar",
        onPress: () => actions.habits.delete(habit.id),
      },
    };
  }
  const selectedHabit = habits.find((h) => h.id === selectedHabitId) ?? null;
  const actionsForModal = selectedHabit ? getActionsForHabit(selectedHabit) : null;

  return (
    <>
      <FlatList
        data={activeHabits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const completed = hasRecord(records, item.id, selectedDate);

          return (
            <HabitItem
              habit={item}
              completed={completed}
              onToggle={(id) => actions.records.toggle(id, selectedDate)}
              onOpenActions={handleOpenActions}
            />
          );
        }}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-8">
            <Text className="text-gray-400">Aún no tenés hábitos</Text>
          </View>
        }
      />
      <HabitActionsModal
        visible={!!selectedHabit}
        primaryAction={actionsForModal?.primary}
        secondaryAction={actionsForModal?.secondary}
        confirmOnSecondary={actionsForModal?.secondary?.label === "Eliminar"}
        onClose={() => setSelectedHabitId(null)}
      />
    </>
  );
}
