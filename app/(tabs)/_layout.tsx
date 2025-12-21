import { getTabs } from "@/navigation/tabs";
import { Ionicons } from "@expo/vector-icons";
import { Link, Tabs } from "expo-router";

import { Pressable, View } from "react-native";

export default function TabsLayout() {
  const tabs = getTabs();

  return (
    <Tabs screenOptions={{ headerShown: true }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.route}
          name={tab.route}
          options={{
            title: tab.label,
            tabBarIcon: ({ color, size }) => <Ionicons name={tab.icon} color={color} size={size} />,

            // Solo en index
            headerRight:
              tab.route === "index"
                ? () => (
                    <View className="flex-row items-center gap-4 pr-4">
                      {/* Archivados */}
                      <Link href="/archived" asChild>
                        <Pressable>
                          <Ionicons name="archive-outline" size={22} />
                        </Pressable>
                      </Link>

                      {/* Agregar hábito */}
                      <Link href="/habit/new" asChild>
                        <Pressable>
                          <Ionicons name="add" size={24} />
                        </Pressable>
                      </Link>
                    </View>
                  )
                : undefined,
          }}
        />
      ))}
    </Tabs>
  );
}
