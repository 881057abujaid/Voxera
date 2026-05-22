import api from "./api";

// Create Conversation
export const createConversation = async (receiverId) => {
    const response = await api.post(`/chat/conversation/${receiverId}`);
    return response.data;
};

// Get Conversations
export const getConversations = async () => {
    const response = await api.get("/chat/conversation");
    return response.data;
};

// Send Message
export const sendMessage = async (messageData) => {
    const response = await api.post("/chat/messages", messageData);
    return response.data;
};

// Get Messages
export const getMessages = async (conversationId) => {
    const response = await api.get(`/chat/messages/${conversationId}`);
    return response.data;
};
