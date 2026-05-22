import uploadToCloudinary from "../utils/uploadToCloudinary.js";
import asyncHandler from "../middlewares/asyncHandler.js";
// Update Community
export const updateCommunity = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;

    const community = await Community.findById(id);
    if (!community) {
        res.status(404);
        throw new Error("Community not found.");
    }

    if (community.creator.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Only creator can update community settings.");
    }

    if (title) community.title = title;
    if (description) community.description = description;

    // Handle Image Uploads
    if (req.files) {
        if (req.files.avatar) {
            const uploadedAvatar = await uploadToCloudinary(req.files.avatar[0].buffer);
            community.avatar = uploadedAvatar.secure_url;
        }
        if (req.files.banner) {
            const uploadedBanner = await uploadToCloudinary(req.files.banner[0].buffer);
            community.banner = uploadedBanner.secure_url;
        }
    }

    await community.save();

    res.status(200).json({
        success: true,
        message: "Community updated successfully.",
        community,
    });
});
import Community from "../models/community.model.js";
import User from "../models/user.model.js";

// Create Community
export const createCommunity = asyncHandler(async (req, res) =>{
    const {name, title, description} = req.body;

    // validations
    if (!name || !title) {
        res.status(400);
        throw new Error("Name and title are required.");
    }

    // Check if communiy already exists
    const existingCommunity = await Community.findOne({ name });
    if (existingCommunity) {
        res.status(400);
        throw new Error("Community already exists.");
    }

    // Creat Community
    const community = new Community({
        name,
        title,
        description,
        creator: req.user._id,
    });

    await community.save();

    // Response
    res.status(201).json({
        success: true,
        message: "Community created successfully.",
        community,
    });
});

// Get all communities
export const getCommunities = asyncHandler(async (req, res) => {
    const communities = await Community.find().populate(
        "creator",
        "username email avatar"
    ).sort({ createdAt: -1 })
    .lean();

    res.status(200).json({
        success: true,
        message: "Communities fetched successfully.",
        communities,
    });
});

export const deleteCommunity = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const community = await Community.findById(id);
    if (!community) {
        res.status(404);
        throw new Error("Community not found.");
    }
    if (community.creator.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("You are not authorized to delete this community.");
    }
    await Community.findByIdAndDelete(id);
    await User.updateMany({ communities: id }, { $pull: { communities: id } });
    res.status(200).json({ success: true, message: "Community deleted successfully." });
});

// Toggle Join Community
export const toggleJoinCommunity = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(req.user._id);
    const community = await Community.findById(id);

    if (!community) {
        res.status(404);
        throw new Error("Community not found.");
    }

    const isMember = user.communities.includes(id);

    if (isMember) {
        // Leave
        user.communities = user.communities.filter(c => c.toString() !== id);
        community.membersCount = Math.max(0, community.membersCount - 1);
    } else {
        // Join
        user.communities.push(id);
        community.membersCount += 1;
    }

    await user.save();
    await community.save();

    res.status(200).json({
        success: true,
        message: isMember ? "Left community." : "Joined community.",
        isMember: !isMember,
    });
});

export const getSingleCommunity = asyncHandler(async (req, res) => {
    const { name } = req.params;

    // Find community by name
    const community = await Community.findOne({ name }).populate(
        "creator",
        "username email avatar"
    ).lean();

    // check if community not found
    if (!community) {
        res.status(404);
        throw new Error("Community not found.");
    }

    // Response
    res.status(200).json({
        success: true,
        message: "Community fetched successfully.",
        community,
    });
});

// Search Communities
export const searchCommunities = asyncHandler(async (req, res) => {
    const query = req.query.q;

    // Validation
    if (!query) {
        res.status(400);
        throw new Error("Search query required.");
    }

    // Regular expression for case-insensitive search
    const regex = new RegExp(query, "i");

    // Search for communities by name or title
    const communities = await Community.find({
        $or: [
            { name: regex },
            { title: regex },
        ],
    }).limit(10)
    .lean();

    // Response
    res.status(200).json({
        success: true,
        results: communities.length,
        message: "Communities searched successfully.",
        communities,
    });
});