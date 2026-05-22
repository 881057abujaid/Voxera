import { useState, useEffect } from "react";
import { getSinglePost } from "../services/post.service";

const useSinglePost = (postId) => {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const data = await getSinglePost(postId);
                setPost(data.post);
            } catch (error) {
                setError(error.response?.data?.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [postId]);

    const refetch = () => {
        const fetchPost = async () => {
            try {
                const data = await getSinglePost(postId);
                setPost(data.post);
            } catch (error) {
                setError(error.response?.data?.message);
            }
        };
        fetchPost();
    };

    return {
        post,
        loading,
        error,
        refetch
    }
};

export default useSinglePost;