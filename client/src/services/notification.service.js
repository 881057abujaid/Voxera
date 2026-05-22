import api from "./api";

// Get Notifications
export const getNotifications = async () => {
    const response = await api.get("/notifications");
    return response.data;
};

// Mark Notification as Read
export const markNotificationAsRead = async (id) => {
    const response = await api.put(`/notifications/${id}/read`);
    return response.data;
};

// Mark All as Read
export const markAllNotificationsAsRead = async () => {
    const response = await api.put("/notifications/read-all");
    return response.data;
};
