import Post from "../models/post.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import Community from "../models/community.model.js";
import Vote from "../models/vote.model.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// Create Post
export const createPost = asyncHandler(async (req, res) => {
    const { title, content, postType, link, communityName } = req.body;

    // Validation
    if (!title || !content || !communityName) {
        res.status(400);
        throw new Error("Title, Content and Community name are required.");
    }

    // Find community by name
    const community = await Community.findOne({ name: communityName });

    // Check id community exists
    if (!community) {
        res.status(404);
        throw new Error("Community not found.");
    }

    let imageUrl;

    // Upload image if provided
    if (req.file) {
        const uploadedImage = await uploadToCloudinary(req.file.buffer);
        imageUrl = uploadedImage.secure_url;
    }

    // Create post
    const post = await Post.create({
        title,
        content,
        postType,
        image: imageUrl,
        link,
        author: req.user._id,
        community: community._id,
    });

    // Response
    res.status(201).json({
        success: true,
        message: "Post created successfully.",
        post,
    });
});

// Get community posts
export const getCommunityPosts = asyncHandler(async (req, res) => {
    // Query parameters
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const sort = req.query.sort || "latest";

    // Skip calculation
    const skip = (page - 1) * limit;

    let sortOption = {};

    // Sorting logic
    if (sort === "popular") {
        sortOption = {
            upvotes: -1
        };
    } else {
        sortOption = {
            createdAt: -1
        };
    }

    // Total Posts Count
    const totalPosts = await Post.countDocuments();

    // Fetch posts with pagination
    const posts = await Post.find()
    .populate({
        path: "author",
        select: "username avatar",
    })
    .populate({
        path: "community",
        select: "name title avatar",
    })
    .sort(sortOption)
    .skip(skip)
    .limit(limit)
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

    // Response
    res.status(200).json({
        success: true,
        message: "Posts fetched successfully.",
        currentPage: page,
        totalPages: Math.ceil(totalPosts / limit),
        totalPosts,
        results: posts.length,
        posts: postsWithVotes,
    });
});

// Get single post by ID
export const getSinglePost = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Find post by ID
    const post = await Post.findById(id)
    .populate({
        path: "author",
        select: "username email avatar",
    })
    .populate({
        path: "community",
        select: "name title avatar",
    })
    .lean();

    // check if post exists
    if (!post) {
        res.status(404);
        throw new Error("Post not found");
    }

    let userVote = null;
    if (req.user) {
        const vote = await Vote.findOne({ user: req.user._id, post: post._id });
        if (vote) userVote = vote.voteType;
    }

    // Response
    res.status(200).json({
        success: true,
        message: "Post fetched successfully.",
        post: { ...post, userVote },
    });
});

// Search posts
export const searchPosts = asyncHandler(async (req, res) => {
    const query = req.query.q;

    // Validation
    if (!query) {
        res.status(400);
        throw new Error("Search query required.")
    }

    // Regular expression for case-insensitive search
    const regex = new RegExp(query, "i");

    // Search by title or content
    const posts = await Post.find({
        $or: [
            { title: regex },
            { content: regex },
        ],
    })
    .populate({
        path: "author",
        select: "username avatar",
    })
    .populate({
        path: "community",
        select: "name title",
    })
    .limit(10)
    .lean();

    // Response
    res.status(200).json({
        success: true,
        results: posts.length,
        message: "Posts searched successfully.",
        posts,
    });
});

// Update Post
export const updatePost = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, content, postType, link, communityName } = req.body;

    // Find post
    const post = await Post.findById(id);

    // Check if post exists
    if (!post) {
        res.status(404);
        throw new Error("Post not found.");
    }

    // Check ownership
    if (post.author.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("You can't edit this post.");
    }

    // Handle Image Update
    if (req.file) {
        const uploadedImage = await uploadToCloudinary(req.file.buffer);
        post.image = uploadedImage.secure_url;
    }

    // Update fields
    if (title) post.title = title;
    if (content) post.content = content;
    if (postType) post.postType = postType;
    if (link) post.link = link;

    // If community name changed, update community reference
    if (communityName) {
        const community = await Community.findOne({ name: communityName });
        if (community) {
            post.community = community._id;
        }
    }

    await post.save();

    // Response
    res.status(200).json({
        success: true,
        message: "Post updated successfully.",
        post,
    });
});

// Delete Post
export const deletePost = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Find post
    const post = await Post.findById(id);

    // Check if post exists
    if (!post) {
        res.status(404);
        throw new Error("Post not found.");
    }

    // Check ownership
    if (post.author.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("You can't delete this post.");
    }

    await post.deleteOne();

    // Response
    res.status(200).json({
        success: true,
        message: "Post deleted successfully.",
    });
});