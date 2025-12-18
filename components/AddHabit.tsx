import { useAppContext } from "@/context/AppContext";
import { useState } from "react";
import { Keyboard, Pressable, Text, TextInput, View } from "react-native";

export function AddHabit() {
  const [title, setTitle] = useState("");
  const { actions } = useAppContext();

  function handleSubmit() {
    const success = actions.habits.add(title);

    if (success) {
      setTitle("");
      Keyboard.dismiss();
    } else {
      alert("Error al crear hábito: Ya existe un hábito con ese nombre.");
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
