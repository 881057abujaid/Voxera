import { useState, useEffect } from "react";
import { getPostComments } from "../services/comment.service";

const useComments = (postId) => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchComments = async () => {
        try {
            setLoading(true);
            const data = await getPostComments(postId);
            setComments(data.comments);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch comments");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (postId) fetchComments();
    }, [postId]);

    return {
        comments,
        loading,
        error,
        refetch: fetchComments
    };
};

export default useComments;
