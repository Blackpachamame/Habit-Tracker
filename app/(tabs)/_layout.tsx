import { getTabs } from "@/navigation/tabs";
import { Ionicons } from "@expo/vector-icons";
import { Link, Tabs } from "expo-router";

import { Pressable } from "react-native";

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
                    <Link href="/archived" asChild>
                      <Pressable className="pr-4">
                        <Ionicons name="archive-outline" size={22} />
                      </Pressable>
                    </Link>
                  )
                : undefined,
          }}
        />
      ))}
    </Tabs>
  );
}
