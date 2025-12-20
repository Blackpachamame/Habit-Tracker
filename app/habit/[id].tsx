import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function HabitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-white text-lg">Hábito: {id}</Text>
    </View>
  );
}
