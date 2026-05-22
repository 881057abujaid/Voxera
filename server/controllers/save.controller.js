import Post from "../models/post.model.js";
import Save from "../models/save.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// Toggle Save Post
export const toggleSavePost = asyncHandler(async (req, res) => {
    const { postId } = req.params;

    // Check if post exists
    const post = await Post.findById(postId).lean();
    if (!post) {
        res.status(404);
        throw new Error("Post not found.");
    }

    // Check if post already saved
    const existingSave = await Save.findOne({
        user: req.user._id,
        post: postId,
    });

    // If exists, remove
    if (existingSave) {
        await Save.findByIdAndDelete(existingSave._id);

        // Response
        return res.status(200).json({
            success: true,
            message: "Post removed from saves.",
        });
    }

    // If not exists, save
    const newSave = new Save({
        user: req.user._id,
        post: postId,
    });

    await newSave.save();

    // Response
    res.status(200).json({
        success: true,
        message: "Post saved successfully.",
    });
});

// Get saved posts
export const getSavedPosts = asyncHandler(async (req, res) => {
    // Get saved posts
    const saves = await Save.find({ user: req.user._id })
        .populate({
            path: "post",
            populate: [
                {
                    path: "author",
                    select: "username avatar",
                },
                {
                    path: "community",
                    select: "name title avatar",
                },
            ],
        })
        .sort({ createdAt: -1 })
        .lean();

    // Response
    res.status(200).json({
        success: true,
        results: saves.length,
        saves,
    });
});