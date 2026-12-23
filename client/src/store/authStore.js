import {create} from "zustand";
import {persist} from "zustand/middleware";
import { API_BASE } from "../config.js";

const authStore = create (
    persist (
        (set, get) => ({
            token: null,
            user: null,
            isAuthenticated: false,

            login: (token, user) => {
                set({
                    token,
                    user,
                    isAuthenticated: true,
                });
            },

            logout: () => {
                set({
                    token: null,
                    user: null,
                    isAuthenticated: false,
                });
            },

            updateUser: (updatedUser) => {
                set((state) => ({
                    user: {
                        ...state.user,
                        ...updatedUser,
                    },
                }));
            },

            restoreSession: async () => {
                const { token } = get();

                if (!token) {
                    return false;
                }

                try {
                    const response = await fetch (`${API_BASE}/api/auth/me`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });

                    if (response.status === 401) {
                        set({ token: null, user: null, isAuthenticated: false });
                        return false;
                    }

                    if (!response.ok) {
                        throw new Error("Session expired");
                    }
                    
                    const data = await response.json();

                    set ({
                        user: data.user,
                        isAuthenticated: true,
                    });

                    return true;
                } catch (error) {
                    console.error("Session restore failed: ", error);
                    return false;
                }
            },
        }),
        {
            name: "rigsmith-auth",

            onRehydrateStorage: () => {
                return () => {
                    setTimeout (() => {
                        authStore.setState({
                            hasHydrated: true,
                        });
                    }, 0);
                };
            },
        }
    )
);

export default authStore;