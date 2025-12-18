import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";

import { useAppContext } from "@/context/AppContext";
import { hasRecord } from "@/utils/records";

export const options = {
  headerRight: () => (
    <Link href="/archived" asChild>
      <Pressable className="pr-4">
        <Ionicons name="archive-outline" size={22} />
      </Pressable>
    </Link>
  ),
};

export default function TodayScreen() {
  const { state, actions } = useAppContext();
  const { habits, records, selectedDate } = state;

  const activeHabits = habits.filter((h) => !h.archived);

  return (
    <View className="flex-1 p-4">
      {activeHabits.length === 0 ? (
        <Text className="text-gray-400 text-center">No tenés hábitos activos</Text>
      ) : (
        <FlatList
          data={activeHabits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const completed = hasRecord(records, item.id, selectedDate);

            return (
              <Pressable
                onPress={() => actions.records.toggle(item.id, selectedDate)}
                className="flex-row items-center gap-3 py-3">
                <Ionicons name={completed ? "checkmark-circle" : "ellipse-outline"} size={24} />
                <Text
                  className={`text-lg ${completed ? "line-through text-gray-500" : "text-white"}`}>
                  {item.title}
                </Text>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
}
