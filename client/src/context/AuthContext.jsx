import { createContext, useState, useEffect } from "react";
import { getCurrentUser, logoutUser } from "../services/auth.service";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            const storedToken = localStorage.getItem("accessToken");
            if (storedToken) {
                setToken(storedToken);
                try {
                    const response = await getCurrentUser();
                    setUser(response.user);
                } catch (error) {
                    localStorage.removeItem("accessToken");
                    setToken(null);
                    setUser(null);
                    toast.error(error.response?.data?.message || "Failed to fetch user.");
                }
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const refreshUser = async () => {
        try {
            const response = await getCurrentUser();
            setUser(response.user);
        } catch (error) {
            console.error("Failed to refresh user", error);
        }
    };

    const logout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.error("Backend logout failed", error);
        } finally {
            localStorage.removeItem("accessToken");
            setToken(null);
            setUser(null);
            window.location.href = "/login";
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            setUser,
            token,
            setToken,
            loading,
            setLoading,
            refreshUser,
            logout,
        }}>
            {children}
        </AuthContext.Provider>
    );
};