// app/_layout.tsx
import { AuthProvider } from "@/contexts/auth-context";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: "modal" }} />
        <Stack.Screen name="login" /> {/* We'll create this next */}
        {/* Add other top-level screens here if needed */}
      </Stack>
    </AuthProvider>
  );
}
