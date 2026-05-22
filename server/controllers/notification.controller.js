import Notification from "../models/notification.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";

export const getNotifications = asyncHandler(async (req, res) => {
    // Get Notifications
    const notifications = await Notification.find({ recipient: req.user._id })
    .populate({
        path: "sender",
        select: "username avatar",
    })
    .populate({
        path: "post",
        select: "title"
    })
    .sort({ createdAt: -1 })
    .lean();

    // Response
    res.status(200).json({
        success: true,
        results: notifications.length,
        message: "Notification fetched successfully.",
        notifications,
    });
});

export const markAsRead = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Check if notification exists
    const notification = await Notification.findById(id);
    if (!notification) {
        res.status(404);
        throw new Error("Notification not found.");
    }

    // Check ownership
    if (notification.recipient.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Unathorized access to this notification.");
    }

    // Mark as read
    notification.isRead = true;
    await notification.save();

    // Response
    res.status(200).json({
        success: true,
        message: "Notification marked as read.",
    });
});

export const markAllAsRead = asyncHandler(async (req, res) => {
    await Notification.updateMany(
        { recipient: req.user._id, isRead: false },
        { $set: { isRead: true } }
    );

    res.status(200).json({
        success: true,
        message: "All notifications marked as read.",
    });
});