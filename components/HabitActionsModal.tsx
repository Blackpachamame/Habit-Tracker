import { Alert, Modal, Pressable, Text, View } from "react-native";

type Action = {
  label: string;
  onPress: () => void;
};

type HabitActionsModalProps = {
  visible: boolean;
  primaryAction?: Action;
  secondaryAction?: Action;
  confirmOnSecondary?: boolean;
  onClose: () => void;
};

export function HabitActionsModal({
  visible,
  primaryAction,
  secondaryAction,
  confirmOnSecondary,
  onClose,
}: HabitActionsModalProps) {
  const handleActionPress = (action: Action) => {
    onClose();
    action.onPress();
  };

  const handleSecondaryPress = (action: Action) => {
    onClose();

    if (!confirmOnSecondary) {
      action.onPress();
      return;
    }

    Alert.alert(
      "Eliminar hábito",
      "Esta acción eliminará el hábito y todo su historial. ¿Estás seguro?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: action.onPress,
        },
      ]
    );
  };

  return (
    <>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <Pressable className="flex-1 bg-black/40" onPress={onClose}>
          <View className="mt-auto bg-white p-4 rounded-t-xl">
            {primaryAction && (
              <Pressable className="py-3" onPress={() => handleActionPress(primaryAction)}>
                <Text className="text-base font-medium">{primaryAction.label}</Text>
              </Pressable>
            )}

            {secondaryAction && (
              <Pressable className="py-3" onPress={() => handleSecondaryPress(secondaryAction)}>
                <Text className="text-base text-red-600">{secondaryAction.label}</Text>
              </Pressable>
            )}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
