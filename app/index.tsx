// app/index.tsx
import { useAuth } from "@/contexts/auth-context";
import { Redirect } from "expo-router";

export default function Index() {
    const { userId, loading } = useAuth();

    if (loading) {
        return null; // Keeps native splash screen visible
    }

    return <Redirect href={userId ? "/(tabs)" : "/login"} />;
}
