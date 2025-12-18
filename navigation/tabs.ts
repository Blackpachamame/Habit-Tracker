import { Ionicons } from "@expo/vector-icons";

export type TabConfig = {
  route: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export const TABS: TabConfig[] = [
  {
    route: "index",
    label: "Hoy",
    icon: "checkmark-circle",
  },
  {
    route: "stats",
    label: "Estadísticas",
    icon: "stats-chart",
  },
];

export function getTabs(): TabConfig[] {
  return TABS;
}
