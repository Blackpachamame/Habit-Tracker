import type { Habit } from "@/models";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

type HabitItemProps = {
  habit: Habit;
  completed: boolean;
  onToggle: (habitId: string) => void;
  onOpenActions: (habitId: string) => void;
};

export function HabitItem({ habit, completed, onToggle, onOpenActions }: HabitItemProps) {
  const router = useRouter();
  return (
    <View className="flex-row items-center py-3 gap-3">
      {/* Acción principal */}
      <Pressable onPress={() => onToggle(habit.id)} className="flex-row items-center gap-3 flex-1">
        <Ionicons name={completed ? "checkmark-circle" : "ellipse-outline"} size={24} />
        <Text className={`text-lg ${completed ? "line-through text-gray-500" : "text-black"}`}>
          {habit.title}
        </Text>
      </Pressable>

      {/* Acciones */}
      <View className="flex-row items-center gap-3">
        <Pressable onPress={() => router.push(`/habit/${habit.id}`)}>
          <Ionicons name="arrow-forward" size={20} />
        </Pressable>

        <Pressable onPress={() => onOpenActions(habit.id)} hitSlop={8}>
          <Ionicons name="ellipsis-vertical" size={20} />
        </Pressable>
      </View>
    </View>
  );
}
