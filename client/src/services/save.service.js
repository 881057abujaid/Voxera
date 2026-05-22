import api from "./api";

// Toggle Save Post
export const toggleSavePost = async (postId) => {
    const response = await api.post(`/saves/${postId}`);
    return response.data;
};

// Get Saved Posts
export const getSavedPosts = async () => {
    const response = await api.get("/saves");
    return response.data;
};
