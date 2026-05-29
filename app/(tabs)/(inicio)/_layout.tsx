import { Stack } from "expo-router";

export default function HomeStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="marcas/[nombre]" options={{ title: "Marca" }} />
      <Stack.Screen name="categorias/[id]" options={{ title: "Categoría" }} />
    </Stack>
  );
}