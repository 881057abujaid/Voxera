import api from "./api";

export const createPost = async (formData) => {
    const response = await api.post("/posts", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

export const getCommunityPosts = async (params = {}) => {
    const response = await api.get("/posts", { params });
    return response.data;
};

export const getSinglePost = async (postId) => {
    const response = await api.get(`/posts/${postId}`);
    return response.data;
};

export const deletePost = async (postId) => {
    const response = await api.delete(`/posts/${postId}`);
    return response.data;
};

export const updatePost = async (postId, formData) => {
    const response = await api.put(`/posts/${postId}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

export const searchPosts = async (query) => {
    const response = await api.get(`/posts/search?q=${query}`);
    return response.data;
};