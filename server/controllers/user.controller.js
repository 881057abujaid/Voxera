import User from "../models/user.model.js";
import Vote from "../models/vote.model.js";
// Search Users
export const searchUsers = asyncHandler(async (req, res) => {
    const { query } = req.query;
    if (!query) {
        return res.status(200).json({ success: true, users: [] });
    }

    const users = await User.find({
        $or: [
            { username: { $regex: query, $options: "i" } },
            { email: { $regex: query, $options: "i" } }
        ]
    })
    .select("username avatar bio")
    .limit(10)
    .lean();

    res.status(200).json({
        success: true,
        users,
    });
});
import Post from "../models/post.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// Get User Profile
export const getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)
    .select("-password -refreshToken")
    .lean();

    // Check if user exists
    if (!user) {
        res.status(404);
        throw new Error("User not found.");
    }

    // Response
    res.status(200).json({
        success: true,
        message: "Profile fetched successfully.",
        user,
    });
});

// Get Public Profile by Username
export const getPublicProfile = asyncHandler(async (req, res) => {
    const { username } = req.params;
    const user = await User.findOne({ username })
    .select("-password -refreshToken")
    .lean();

    if (!user) {
        res.status(404);
        throw new Error("User not found.");
    }

    res.status(200).json({
        success: true,
        user,
    });
});

// Get User Posts (Any User)
export const getAnyUserPosts = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const posts = await Post.find({ author: userId })
    .populate({
        path: "community",
        select: "name title avatar",
    })
    .sort({ createdAt: -1 })
    .lean();

    // Add userVote if logged in
    const postsWithVotes = await Promise.all(posts.map(async (post) => {
        let userVote = null;
        if (req.user) {
            const vote = await Vote.findOne({ user: req.user._id, post: post._id });
            if (vote) userVote = vote.voteType;
        }
        return { ...post, userVote };
    }));

    res.status(200).json({
        success: true,
        posts: postsWithVotes,
    });
});

// Update Profile
export const updateProfile = asyncHandler(async (req, res) => {
    const { username, bio } = req.body;
    
    // Check is user exists
    const user = await User.findById(req.user._id);
    if (!user) {
        res.status(404);
        throw new Error("User not found.");
    }

    // Update profile
    if (username) user.username = username;
    if (bio) user.bio = bio;

    // Avatar upload
    if (req.file) {
        const uploadedAvatar = await uploadToCloudinary(req.file.buffer);
        user.avatar = uploadedAvatar.secure_url;
    }

    // Save user
    await user.save();

    // Response
    res.status(200).json({
        success: true,
        message: "Profile updated successfully.",
        user,
    });
});