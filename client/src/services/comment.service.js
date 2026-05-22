import api from "./api";

// Create Comment
export const createComment = async (postId, text) => {
    const response = await api.post(`/comments`, { postId, text });
    return response.data;
};

// Get Post Comments
export const getPostComments = async (postId) => {
    const response = await api.get(`/comments/${postId}`);
    return response.data;
};

// Update Comment
export const updateComment = async (id, text) => {
    const response = await api.put(`/comments/${id}`, { text });
    return response.data;
};

// Delete Comment
export const deleteComment = async (id) => {
    const response = await api.delete(`/comments/${id}`);
    return response.data;
};
