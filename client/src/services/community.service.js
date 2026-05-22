import api from "./api";

// Create Community
export const createCommunity = async (communityData) => {
    const response = await api.post("/communities", communityData);
    return response.data;
};

// Get All Communities
export const getCommunities = async () => {
    const response = await api.get("/communities");
    return response.data;
};

// Get Single Community
export const getSingleCommunity = async (name) => {
    const response = await api.get(`/communities/${name}`);
    return response.data;
};

// Search Communities
export const searchCommunities = async (query) => {
    const response = await api.get(`/communities/search?q=${query}`);
    return response.data;
};

// Toggle Join Community
export const toggleJoinCommunity = async (id) => {
    const response = await api.post(`/communities/join/${id}`);
    return response.data;
};

// Delete Community
export const deleteCommunity = async (id) => {
    const response = await api.delete(`/communities/${id}`);
    return response.data;
};

// Update Community
export const updateCommunity = async (id, communityData) => {
    const response = await api.put(`/communities/${id}`, communityData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};
