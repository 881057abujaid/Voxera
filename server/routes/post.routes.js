import express from "express";
import { protect, optionalProtect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";
import {
    createPost,
    getCommunityPosts,
    getSinglePost,
    searchPosts,
    updatePost,
    deletePost
} from "../controllers/post.controller.js";

const router = express.Router();

router.post("/", protect, upload.single("image"), createPost);
router.get("/", optionalProtect, getCommunityPosts);
router.get("/search", searchPosts);
router.get("/:id", optionalProtect, getSinglePost);
router.put("/:id", protect, upload.single("image"), updatePost);
router.delete("/:id", protect, deletePost);

export default router;