import type { Habit } from "@/models";
import { Pressable, Text, View } from "react-native";

type ArchivedHabitItemProps = {
  habit: Habit;
  isOpen: boolean;
  onOpen(): void;
  onClose(): void;
  onReactivate(habitId: string): void;
  onDelete(habitId: string): void;
};

export function ArchivedHabitItem({
  habit,
  isOpen,
  onOpen,
  onClose,
  onReactivate,
  onDelete,
}: ArchivedHabitItemProps) {
  return (
    <View>
      <Pressable onPress={onOpen}>
        <Text>{habit.title}</Text>
      </Pressable>

      {isOpen && (
        <View>
          <Pressable onPress={() => onReactivate(habit.id)}>
            <Text>Reactivar</Text>
          </Pressable>

          <Pressable onPress={() => onDelete(habit.id)}>
            <Text>Eliminar</Text>
          </Pressable>

          <Pressable onPress={onClose}>
            <Text>Cancelar</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
