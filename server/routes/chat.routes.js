import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import {
    createConversation,
    getConversations,
    sendMessage,
    getMessages,
} from "../controllers/conversation.controller.js";

const router = express.Router();

router.post("/conversation/:receiverId", protect, createConversation);
router.get("/conversation", protect, getConversations);
router.post("/messages", protect, sendMessage);
router.get("/messages/:conversationId", protect, getMessages);

export default router;