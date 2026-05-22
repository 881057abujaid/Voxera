import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { votePost } from "../controllers/vote.controller.js";

const router = express.Router();

router.post("/", protect, votePost);

export default router;