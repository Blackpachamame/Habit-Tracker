import { toggleRecord } from "@/context/appActions";
import { useAppContext } from "@/context/AppContext";
import { hasRecord } from "@/utils/records";
import { FlatList, Pressable, Text } from "react-native";

export function HabitList() {
  const {
    state: { habits, records, selectedDate },
    dispatch,
  } = useAppContext();

  const activeHabits = habits.filter((h) => !h.archived);

  return (
    <FlatList
      data={activeHabits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const completed = hasRecord(records, item.id, selectedDate);

        return (
          <Pressable
            onPress={() =>
              toggleRecord({ habits, records, selectedDate }, dispatch, item.id, selectedDate)
            }
            className="flex-row items-center p-4 border-b border-gray-700">
            <Text
              className={`flex-1 text-base ${
                completed ? "text-gray-400 line-through" : "text-white"
              }`}>
              {item.title}
            </Text>

            {completed && <Text className="text-green-500 text-lg">✓</Text>}
          </Pressable>
        );
      }}
    />
  );
}
