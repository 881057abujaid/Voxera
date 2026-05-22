import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { getSavedPosts, toggleSavePost } from "../controllers/save.controller.js";

const router = express.Router();

router.post("/:postId", protect, toggleSavePost);
router.get("/", protect, getSavedPosts);

export default router;