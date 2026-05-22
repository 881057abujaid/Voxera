import { useState, useEffect } from "react";
import { getCommunityPosts } from "../services/post.service";

const usePosts = (params = {}) => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const data = await getCommunityPosts(params);
            setPosts(data.posts || []);
        } catch (error) {
            setError(error.response?.data?.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPosts();
    }, [JSON.stringify(params)]);

    return {
        posts,
        loading,
        error,
        refetch: fetchPosts,
    };
};

export default usePosts;