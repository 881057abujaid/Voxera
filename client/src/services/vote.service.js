import api from "./api";

// Vote Post
export const votePost = async (postId, voteType) => {
    const response = await api.post("/votes", { postId, voteType });
    return response.data;
};

// Vote Comment
export const voteComment = async (commentId, voteType) => {
    const response = await api.post("/votes/comment", { commentId, voteType });
    return response.data;
};
