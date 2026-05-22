import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import { io, onlineUsers } from "../server.js";

// Create conversation for direct messages
export const createConversation = asyncHandler(async (req, res) => {
    const { receiverId } = req.params;

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
        participants: {
            $all: [req.user._id, receiverId],
        },
    });

    // Create conversation if not exists
    if (!conversation) {
        conversation = await Conversation.create({
            participants: [req.user._id, receiverId],
        });
    }

    // Response
    res.status(200).json({
        success: true,
        message: "Conversation created successfully.",
        conversation,
    });
});

// Get conversations for user
export const getConversations = asyncHandler(async (req, res) => {
    const conversations = await Conversation.find({
        participants: req.user._id,
    })
    .populate({
        path: "participants",
        select: "username avatar",
    })
    .sort({ updatedAt: -1 })
    .lean();

    // Response
    res.status(200).json({
        success: true,
        message: "Conversations fetched successfully.",
        conversations,
    });
});

// Send Message
export const sendMessage = asyncHandler(async (req, res) => {
    const { conversationId, text } = req.body;

    // Validation
    if (!conversationId || !text) {
        res.status(400);
        throw new Error("Conversation Id and Text are required.");
    }

    // Find conversation and check participants
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
        res.status(404);
        throw new Error("Conversation not found.");
    }

    if (!conversation.participants.includes(req.user._id)) {
        res.status(403);
        throw new Error("You are not a participants of this conversation.");
    }

    // Create message
    const message = await Message.create({
        conversation: conversationId,
        sender: req.user._id,
        text,
    });

    // Real-time notification for new message
    conversation.participants.forEach((participant) => {
        const receiverSocketId = onlineUsers.get(participant.toString());
        if (receiverSocketId && participant.toString() !== req.user._id.toString()) {
            io.to(receiverSocketId).emit("newMessage", {
                conversationId,
                message,
                sender: req.user,
            });
        }
    });

    // Update conversation time
    conversation.updatedAt = Date.now();
    await conversation.save();

    // Response
    res.status(200).json({
        success: true,
        message: "Message sent successfully.",
        message,
    });
});

// Get Messages
export const getMessages = asyncHandler(async (req, res) => {
    const { conversationId } = req.params;

    const messages = await Message.find({
        conversation: conversationId,
    })
    .populate({
        path: "sender",
        select: "username avatar",
    })
    .sort({ createdAt: 1 })
    .lean();

    // Response
    res.status(200).json({
        success: true,
        message: "Messages fetched successfully.",
        messages,
    });
});