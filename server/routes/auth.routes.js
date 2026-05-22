import express from "express";
import {
    registerUser,
    loginUser,
    getMe,
    logoutUser,
    refreshAccessToken,
} from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/refresh-token", refreshAccessToken);
router.get("/me", protect, getMe);

export default router;