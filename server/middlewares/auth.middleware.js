import { verifyAccessToken } from "../utils/generateToken.js";
import User from "../models/user.model.js";
import asyncHandler from "./asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        res.status(401);
        throw new Error("Unauthorized: Token not found.");
    }

    const decoded = verifyAccessToken(token);
    req.user = await User.findById(decoded.userId).select("-password");

    next();
});

export const optionalProtect = asyncHandler(async (req, res, next) => {
    let token;

    if (req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (token) {
        try {
            const decoded = verifyAccessToken(token);
            req.user = await User.findById(decoded.userId).select("-password");
        } catch (error) {
            // Ignore error
        }
    }

    next();
});