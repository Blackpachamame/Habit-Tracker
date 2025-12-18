import { useAppContext } from "@/context/AppContext";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, Text, View } from "react-native";

export const options = {
  title: "Archivados",
};

export default function ArchivedScreen() {
  const { state, actions } = useAppContext();

  const archivedHabits = state.habits.filter((h) => h.archived);

  if (archivedHabits.length === 0) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-400">No tenés hábitos archivados</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 p-4">
      <FlatList
        data={archivedHabits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between py-3">
            <Text className="text-white text-lg">{item.title}</Text>

            <View className="flex-row gap-4">
              {/* Desarchivar */}
              <Pressable onPress={() => actions.habits.toggleArchive(item.id)}>
                <Ionicons name="arrow-undo-outline" size={22} />
              </Pressable>

              {/* Eliminar */}
              <Pressable onPress={() => actions.habits.delete(item.id)}>
                <Ionicons name="trash-outline" size={22} />
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}
