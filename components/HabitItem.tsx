import { Habit } from "@/models";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

type HabitItemProps = {
  habit: Habit;
  completed: boolean;
  onToggle: () => void;
};

export function HabitItem({ habit, completed, onToggle }: HabitItemProps) {
  return (
    <View className="flex-row items-center py-3 gap-3">
      <Pressable onPress={onToggle} className="flex-row items-center gap-3 flex-1">
        <Ionicons name={completed ? "checkmark-circle" : "ellipse-outline"} size={24} />
        <Text className={`text-lg ${completed ? "line-through text-gray-500" : "text-white"}`}>
          {habit.title}
        </Text>
      </Pressable>

      <Link
        href={{
          pathname: "/habit/[id]",
          params: { id: habit.id },
        }}
        asChild>
        <Pressable hitSlop={8}>
          <Ionicons name="chevron-forward" size={20} />
        </Pressable>
      </Link>
    </View>
  );
}
