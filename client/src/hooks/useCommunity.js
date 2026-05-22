import { useState, useEffect } from "react";
import { getSingleCommunity } from "../services/community.service";

const useCommunity = (communityName) => {
    const [community, setCommunity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCommunity = async () => {
        try {
            setLoading(true);
            const data = await getSingleCommunity(communityName);
            setCommunity(data.community);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to fetch community");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (communityName) fetchCommunity();
    }, [communityName]);

    return {
        community,
        loading,
        error,
        refetch: fetchCommunity
    };
};

export default useCommunity;
