import { deleteHabit, reactivateHabit } from "@/context/appActions";
import { useAppContext } from "@/context/AppContext";
import { useState } from "react";
import { FlatList } from "react-native";
import { ArchivedHabitItem } from "./ArchivedHabitItem";

export function ArchivedHabitList() {
  const { state, dispatch } = useAppContext();
  const archivedHabits = state.habits.filter((h) => h.archived);
  const [openId, setOpenId] = useState<string | null>(null);

  const handleReactivate = (habitId: string) => {
    reactivateHabit(dispatch, habitId);
    setOpenId(null);
  };

  const handleDelete = (habitId: string) => {
    deleteHabit(state, dispatch, habitId);
    setOpenId(null);
  };

  return (
    <FlatList
      data={archivedHabits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const isOpen = openId === item.id;

        return (
          <ArchivedHabitItem
            habit={item}
            isOpen={isOpen}
            onOpen={() => setOpenId(item.id)}
            onClose={() => setOpenId(null)}
            onReactivate={handleReactivate}
            onDelete={handleDelete}
          />
        );
      }}
    />
  );
}
