import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/hashPassword.js";
import validator from "validator";
import { generateRefreshToken, generateToken, verifyRefreshToken } from "../utils/generateToken.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// Register User
export const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

        // Validations
        if (!username || !email || !password) {
            res.status(400);
            throw new Error("All fields are required.");
        }

        console.log("All fields are Ok");

        // Email validation
        if (!validator.isEmail(email)) {
            res.status(400);
            throw new Error("Invalid email.");
        }

        console.log("Email is valid");

        // Password validation
        if (password.length < 6) {
            res.status(400);
            throw new Error("Password must be at least 6 characters long.");
        }

        console.log("Password is Ok");

        // Check id user already exists
        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });
        if (existingUser) {
            res.status(400);
            throw new Error("User already exists.");
        }

        console.log("User does not exist");

        // Hash Password
        const hashedPassword = await hashPassword(password);

        console.log("Password hashed");

        console.log(hashedPassword);

        // Create user
        const user = new User({
            username,
            email,
            password: hashedPassword,
        });
        await user.save();

        console.log("User saved");

        // Response
        res.status(201).json({
            success: true,
            message: "User registered successfully.",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })

        console.log("Response sent");
});

// Login User
export const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

        // Validations
        if (!email || !password) {
            res.status(400);
            throw new Error("All fields are required.");
        }

        // Email validation
        if (!validator.isEmail(email)) {
            res.status(400);
            throw new Error("Invalid email.");
        }

        // Password validation
        if (password.length < 6) {
            res.status(400);
            throw new Error("Password must be at least 6 characters long.");
        }

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            res.status(404);
            throw new Error("User not found.");
        }

        // Compare password
        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            res.status(403);
            throw new Error("Forbidden: Invalid credentials.");
        }

        const accessToken = generateToken(user._id);
        const refreshToken = generateRefreshToken(user._id);

        // Update refresh token in database
        user.refreshToken = refreshToken;
        await user.save();

        // Set refresh token in cookie
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // Response
        res.status(200).json({
            success: true,
            message: "User logged in successfully.",
            accessToken,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            },
        });
});

// Refresh Access Token
export const refreshAccessToken = asyncHandler(async (req, res) => {
        // Get refresh token from cookie
        const refreshToken = req.cookies.refreshToken;

        // Check if refresh token exists
        if (!refreshToken) {
            res.status(401);
            throw new Error("Unauthorized: Refresh token not found.");
        }

        // Verify refresh token
        const decoded = verifyRefreshToken(refreshToken);

        // Find user by Id
        const user = await User.findById(decoded.userId);

        // Check if user exists
        if (!user) {
            res.status(403);
            throw new Error("Forbidden: Invalid refresh token.");
        }

        // Match refresh token from database
        if (user.refreshToken !== refreshToken) {
            res.status(403);
            throw new Error("Forbidden: Refresh token doesn't match.");
        }

        // Generate new access token
        const newAccessToken = generateToken(user._id);

        // Response
        res.status(200).json({
            success: true,
            message: "Access token refreshed successfully.",
            accessToken: newAccessToken
        });
});

// Get User Profile
export const getMe = asyncHandler(async (req, res) => {
        // Response
        res.status(200).json({
            success: true,
            message: "User profile fetched successfully.",
            user: req.user
        });
});

// Logout User
export const logoutUser = asyncHandler(async (req, res) => {
        // Get refresh token from cookie
        const refreshToken = req.cookies.refreshToken;

        // Check if refresh token exists
        if (!refreshToken) {
            res.status(401);
            throw new Error("Unauthorized: Refresh token not found.");
        }

        const decoded = verifyRefreshToken(refreshToken);

        const user = await User.findById(decoded.userId);

        if (!user) {
            res.status(403);
            throw new Error("Forbidden: User not found.");
        }

        // Match refresh token from database
        if (user.refreshToken !== refreshToken) {
            res.status(403);
            throw new Error("Forbidden: Invalid refresh token.");
        }

        // Logout user
        user.refreshToken = null;
        await user.save();

        // Clear refresh token cookie
        res.clearCookie("refreshToken");

        res.status(200).json({
            success: true,
            message: "Logout successful."
        });
});