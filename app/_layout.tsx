import { AppProvider } from "@/context/AppContext";
import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack />
    </AppProvider>
  );
}
