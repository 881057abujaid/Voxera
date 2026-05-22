import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { createCommunity, getCommunities, getSingleCommunity, searchCommunities, toggleJoinCommunity, deleteCommunity, updateCommunity } from "../controllers/community.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post("/", protect, createCommunity);
router.post("/join/:id", protect, toggleJoinCommunity);
router.get("/", getCommunities);
router.get("/search", searchCommunities);
router.get("/:name", getSingleCommunity);
router.delete("/:id", protect, deleteCommunity);
router.put("/:id", protect, upload.fields([{ name: "avatar", maxCount: 1 }, { name: "banner", maxCount: 1 }]), updateCommunity);

export default router;