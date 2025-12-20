import { AppProvider } from "@/context/AppContext";
import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="archived"
          options={{
            title: "Archivados",
            headerBackTitle: "Volver",
          }}
        />
      </Stack>
    </AppProvider>
  );
}
