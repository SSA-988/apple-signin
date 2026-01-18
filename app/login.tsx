// app/login.tsx
import { useAuth } from "@/contexts/auth-context";
import * as AppleAuthentication from "expo-apple-authentication";
import { useRouter } from "expo-router";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
    const { login } = useAuth();
    const router = useRouter();

    const handleAppleSignIn = async () => {
        try {
            const credential = await AppleAuthentication.signInAsync({
                requestedScopes: [
                    AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                    AppleAuthentication.AppleAuthenticationScope.EMAIL,
                ],
            });

            await login(credential);
            router.replace("/(tabs)"); // Navigate to tabs without back button
        } catch (error: any) {
            if (error.code === "ERR_REQUEST_CANCELED") {
                // User cancelled
            } else {
                console.error("Apple Sign In error:", error);
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome!</Text>
            <Text style={styles.subtitle}>Sign in to continue</Text>

            {Platform.OS === "ios" && (
                <AppleAuthentication.AppleAuthenticationButton
                    buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
                    buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
                    cornerRadius={8}
                    style={styles.button}
                    onPress={handleAppleSignIn}
                />
            )}

            {Platform.OS !== "ios" && (
                <Text style={styles.fallback}>
                    Apple Sign In is only available on iOS
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 18,
        color: "#666",
        marginBottom: 60,
    },
    button: {
        width: 300,
        height: 52,
    },
    fallback: {
        fontSize: 16,
        color: "#999",
    },
});
