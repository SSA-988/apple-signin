// auth-context.tsx
import * as AppleAuthentication from "expo-apple-authentication";
import * as SecureStore from "expo-secure-store";
import React, { createContext, useContext, useEffect, useState } from "react";

const ID_KEY = "appleAuthUserId";
const NAME_KEY = "appleAuthName";
const EMAIL_KEY = "appleAuthEmail";

interface User {
    id: string | null;
    name: string | null;
    email: string | null;
}

interface AuthContextType {
    user: User;
    loading: boolean;
    login: (
        credential: AppleAuthentication.AppleAuthenticationCredential,
    ) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User>({ id: null, name: null, email: null });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadStoredAuth() {
            try {
                const storedId = await SecureStore.getItemAsync(ID_KEY);
                if (storedId) {
                    const state =
                        await AppleAuthentication.getCredentialStateAsync(storedId);
                    if (
                        state ===
                        AppleAuthentication.AppleAuthenticationCredentialState.AUTHORIZED
                    ) {
                        const name = await SecureStore.getItemAsync(NAME_KEY);
                        const email = await SecureStore.getItemAsync(EMAIL_KEY);
                        setUser({ id: storedId, name, email });
                    } else {
                        // Revoked — clear everything
                        await SecureStore.deleteItemAsync(ID_KEY);
                        await SecureStore.deleteItemAsync(NAME_KEY);
                        await SecureStore.deleteItemAsync(EMAIL_KEY);
                    }
                }
            } catch (error) {
                console.error("Error loading auth:", error);
            } finally {
                setLoading(false);
            }
        }
        loadStoredAuth();
    }, []);

    const login = async (
        credential: AppleAuthentication.AppleAuthenticationCredential,
    ) => {
        const id = credential.user;
        await SecureStore.setItemAsync(ID_KEY, id);

        // Only store name/email if provided (first-time only)
        if (credential.fullName) {
            const formattedName = [
                credential.fullName.givenName,
                credential.fullName.familyName,
            ]
                .filter(Boolean)
                .join(" ")
                .trim();
            if (formattedName) {
                await SecureStore.setItemAsync(NAME_KEY, formattedName);
            }
        }
        if (credential.email) {
            await SecureStore.setItemAsync(EMAIL_KEY, credential.email);
        }

        // Update state with latest
        const name = await SecureStore.getItemAsync(NAME_KEY);
        const email = await SecureStore.getItemAsync(EMAIL_KEY);
        setUser({ id, name, email });
    };

    const logout = async () => {
        await SecureStore.deleteItemAsync(ID_KEY);
        await SecureStore.deleteItemAsync(NAME_KEY);
        await SecureStore.deleteItemAsync(EMAIL_KEY);
        setUser({ id: null, name: null, email: null });
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
}
