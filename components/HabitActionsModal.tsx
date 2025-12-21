import { Modal, Pressable, Text, View } from "react-native";

type Action = {
  label: string;
  onPress: () => void;
};

type HabitActionsModalProps = {
  visible: boolean;
  primaryAction?: Action;
  secondaryAction?: Action;
  onClose: () => void;
};

export function HabitActionsModal({
  visible,
  primaryAction,
  secondaryAction,
  onClose,
}: HabitActionsModalProps) {
  const handleActionPress = (action: Action) => {
    onClose();
    action.onPress();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/40" onPress={onClose}>
        <View className="mt-auto bg-white p-4 rounded-t-xl">
          {primaryAction && (
            <Pressable className="py-3" onPress={() => handleActionPress(primaryAction)}>
              <Text className="text-base font-medium">{primaryAction.label}</Text>
            </Pressable>
          )}

          {secondaryAction && (
            <Pressable className="py-3" onPress={() => handleActionPress(secondaryAction)}>
              <Text className="text-base text-red-600">{secondaryAction.label}</Text>
            </Pressable>
          )}
        </View>
      </Pressable>
    </Modal>
  );
}
