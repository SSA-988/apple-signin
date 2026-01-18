// app/(tabs)/index.tsx
import { useRouter } from "expo-router";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { HelloWave } from "@/components/hello-wave";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/contexts/auth-context"; // adjust path if needed

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const displayName = user.name || "there";
  const avatarInitial = user.name?.charAt(0).toUpperCase() || "U";

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar + Greeting */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <ThemedText type="title" style={styles.avatarText}>
              {avatarInitial}
            </ThemedText>
          </View>
          <ThemedView style={styles.titleContainer}>
            <ThemedText type="title">Hi, {displayName}!</ThemedText>
            <HelloWave />
          </ThemedView>
          <ThemedText style={styles.subtitle}>
            You're signed in with Apple 🍎
          </ThemedText>
        </View>

        {/* User Info Card */}
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Account Details</ThemedText>
          {user.email && (
            <ThemedText style={styles.infoText}>Email: {user.email}</ThemedText>
          )}
          <ThemedText style={styles.infoText}>
            User ID: {user.id ? `${user.id.slice(0, 12)}...` : "N/A"}
          </ThemedText>
        </ThemedView>

        {/* Logout Button */}
        <ThemedView style={styles.card}>
          <ThemedText type="subtitle">Sign Out</ThemedText>
          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <ThemedText style={styles.logoutText}>Logout</ThemedText>
          </Pressable>
        </ThemedView>

        {/* Optional extra space/content */}
        <ThemedView style={styles.card}>
          <ThemedText type="default">
            Add your app content here — lists, feeds, settings, etc.
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff", // matches your light background
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40, // extra bottom space so last card isn't cramped
  },
  profileHeader: {
    alignItems: "center",
    marginTop: 40, // generous top breathing room after safe area
    marginBottom: 40,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarText: {
    fontSize: 48,
    color: "#666",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  card: {
    gap: 12,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    backgroundColor: Platform.OS === "ios" ? "#ffffff99" : "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  infoText: {
    fontSize: 16,
    color: "#333",
  },
  logoutButton: {
    marginTop: 8,
    paddingVertical: 14,
    paddingHorizontal: 32,
    backgroundColor: "#ff3b30",
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 18,
  },
});
