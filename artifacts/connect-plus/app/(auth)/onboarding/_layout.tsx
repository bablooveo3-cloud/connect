import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }}>
      <Stack.Screen name="photos" />
      <Stack.Screen name="name" />
      <Stack.Screen name="birthday" />
      <Stack.Screen name="identity" />
      <Stack.Screen name="goals" />
      <Stack.Screen name="interests" />
      <Stack.Screen name="about" />
      <Stack.Screen name="location" />
    </Stack>
  );
}
