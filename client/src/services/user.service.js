import api from "./api";

// Get My Profile
export const getMyProfile = async () => {
    const response = await api.get("/users/me");
    return response.data;
};

// Get My Posts
export const getMyPosts = async (userId) => {
    const response = await api.get(`/users/${userId}/posts`);
    return response.data;
};

// Get User Posts (Public)
export const getUserPosts = async (userId) => {
    const response = await api.get(`/users/${userId}/posts`);
    return response.data;
};

// Update Profile
export const updateProfile = async (profileData) => {
    const response = await api.put("/users/me", profileData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

// Get Public Profile
export const getPublicProfile = async (username) => {
    const response = await api.get(`/users/profile/${username}`);
    return response.data;
};

// Search Users
export const searchUsers = async (query) => {
    const response = await api.get(`/users/search?query=${query}`);
    return response.data;
};
