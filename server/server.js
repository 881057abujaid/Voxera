import dotenv from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";
import { Server } from "socket.io";
import http from "http";
import Conversation from "./models/conversation.model.js";

dotenv.config();
connectDB();

const PORT = process.env.PORT || 5000;

// Create http server
const server = http.createServer(app);

export let io;

// Create socket io server
io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true,
    },
});

export const onlineUsers = new Map();

// Handle new socket connections
io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    // User joins a room
    socket.on("register", (userId) => {
        onlineUsers.set(userId, socket.id);
        console.log(`User registered: ${userId}`);
    });

    // User disconnects
    socket.on("disconnect", () => {
        for (const [userId, socketId] of onlineUsers.entries()) {
            if (socketId === socket.id) {
                onlineUsers.delete(userId);
                console.log(`User disconnected: ${userId}`);
                break;
            }
        }
    });

    // Handle new messages
    socket.on("joinConversation", (conversationId) => {
        socket.join(conversationId);
        console.log(`User joined conversation: ${conversationId}`);
    });

    // User joins a conversation
    socket.on("leaveConversation", (conversationId) => {
        socket.leave(conversationId);
        console.log(`User left conversation: ${conversationId}`);
    });

    // Typing Indicator
    socket.on("typing", ({ conversationId, user }) => {
        socket.to(conversationId).emit("userTyping", { conversationId, user });
    });

    // Stop Typing Indicator
    socket.on("stopTyping", ({ conversationId, user }) => {
        socket.to(conversationId).emit("userStoppedTyping", { conversationId, user });
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});