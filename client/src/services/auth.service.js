import api from "./api";

// Login User
export const loginUser = async (formData) => {
    const response = await api.post("/auth/login", formData);
    return response.data;
};

// Register User
export const registerUser = async (formData) => {
    const response = await api.post("/auth/register", formData);
    return response.data;
};

// Logout User
export const logoutUser = async () => {
    const response = await api.post("/auth/logout");
    return response.data;
};

// Get Current User
export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};

// Get New Access Token
export const getNewAccessToken = async () => {
    const response = await api.post("/auth/refresh-token");
    return response.data;
};