import express from "express";
import { protect, optionalProtect } from "../middlewares/auth.middleware.js";
import { getProfile, getAnyUserPosts, updateProfile, getPublicProfile, searchUsers } from "../controllers/user.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/me", protect, getProfile);
router.get("/search", searchUsers);
router.get("/profile/:username", getPublicProfile);
router.get("/:userId/posts", optionalProtect, getAnyUserPosts);
router.put("/me", protect, upload.single("avatar"), updateProfile);

export default router;