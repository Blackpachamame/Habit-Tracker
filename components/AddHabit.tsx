import { useAppContext } from "@/context/AppContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Keyboard, Pressable, Text, TextInput, View } from "react-native";

export function AddHabit() {
  const [title, setTitle] = useState("");
  const { actions } = useAppContext();
  const router = useRouter();

  function handleSubmit() {
    const success = actions.habits.add(title);

    if (success) {
      setTitle("");
      Keyboard.dismiss();
      Alert.alert("Hábito creado");
      router.replace("/(tabs)");
    } else {
      Alert.alert("Error", "Ya existe un hábito con ese nombre.");
    }
  }

  return (
    <View className="p-4 gap-3">
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Nuevo hábito"
        className="border border-gray-700 rounded-lg px-3 py-2 text-white"
        placeholderTextColor="#6b7280"
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />

      <Pressable onPress={handleSubmit} className="bg-white rounded-lg py-2 items-center">
        <Text className="text-black font-medium">Agregar hábito</Text>
      </Pressable>
    </View>
  );
}
