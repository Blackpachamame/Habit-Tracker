import { DailyRecord } from "@/models";
import { FlatList, Text, View } from "react-native";

type Props = {
  records: DailyRecord[];
};

export function HabitHistory({ records }: Props) {
  if (records.length === 0) {
    return (
      <View className="py-4">
        <Text className="text-gray-400">Todavía no hay registros para este hábito</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={records}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View className="py-2">
          <Text>{item.date}</Text>
        </View>
      )}
    />
  );
}
