import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import {
    addComment,
    getPostComments,
    updateComment,
    deleteComment
} from "../controllers/comment.controller.js";

const router = express.Router();

router.post("/", protect, addComment);
router.get("/:postId", getPostComments);
router.put("/:id", protect, updateComment);
router.delete("/:id", protect, deleteComment);

export default router;