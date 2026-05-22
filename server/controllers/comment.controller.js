import { io, onlineUsers } from "../server.js";
import Comment from "../models/comment.model.js";
import Post from "../models/post.model.js";
import Notification from "../models/notification.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";

// Add Comment
export const addComment = asyncHandler(async (req, res) => {
    const { text, postId } = req.body;

    // Validation
    if (!text || !postId) {
        res.status(400);
        throw new Error("Comment text and Post Id are required.");
    }

    // Check if post exists
    const post = await Post.findById(postId);
    if (!post) {
        res.status(404);
        throw new Error("Post not found.");
    }

    // Create comment
    const comment = await Comment.create({
        text,
        post: postId,
        author: req.user._id,
    });

    // Create Notification for post author
    if (post.author.toString() !== req.user._id.toString()) {
        // Create a notification for the author
        await Notification.create({
            recipient: post.author,
            sender: req.user._id,
            post: postId,
            type: "comment",
            message: `${req.user.username} commented on your post.`
        });

        // Send real-time notification
        const receiverSocketId = onlineUsers.get(post.author.toString());
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newNotification", {
                postId: post._id,
                type: "comment",
                message: `${req.user.username} commented on your post.`,
                user: req.user,
            });
        }
    }

    // Increment comment count
    post.commentsCount += 1;
    await post.save();

    // Populate author
    await comment.populate({
        path: "author",
        select: "username avatar",
    });

    // Response
    res.status(201).json({
        success: true,
        message: "Comment added successfully",
        comment,
    });
});

// Get Comments by Post Id
export const getPostComments = asyncHandler(async (req, res) => {
    const { postId } = req.params;

    // Validate Post
    const post = await Post.findById(postId);
    if (!post) {
        res.status(404);
        throw new Error("Post not found.");
    }

    // Get comments for post
    const comments = await Comment.find({ post: postId })
    .populate({
        path: "author",
        select: "username avatar"
    })
    .sort({ createdAt: -1 })
    .lean();

    // Response
    res.status(200).json({
        success: true,
        results: comments.length,
        message: "Comments fetched successfully",
        comments,
    });
});

// Update Comment
export const updateComment = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { text } = req.body;

    // Validation
    if (!text) {
        res.status(400);
        throw new Error("Comment text is required.");
    }

    // Find comment
    const comment = await Comment.findById(id);

    // Check if comment exists
    if (!comment) {
        res.status(404);
        throw new Error("Comment not found.");
    }

    // Check Ownership
    if (comment.author.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("You can't edit this comment.");
    }

    // Update comment
    comment.text = text;

    await comment.save();

    // Response
    res.status(200).json({
        success: true,
        message: "Comment updated successfully.",
        comment,
    });
});

// Delete Comment
export const deleteComment = asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Find comment
    const comment = await Comment.findById(id);

    // Check id comment exists
    if (!comment) {
        res.status(404);
        throw new Error("Comment not found.");
    }

    // Check ownership
    if (comment.author.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("You can't delete this comment.");
    }

    // Decrement comment count & Handle Notifications
    const post = await Post.findById(comment.post);
    if (post) {
        post.commentsCount = Math.max(0, post.commentsCount - 1);
        await post.save();

        // Create notification for post author
        if (post.author.toString() !== req.user._id.toString()) {
            // Create a notification for the author
            await Notification.create({
                recipient: post.author,
                sender: req.user._id,
                post: post._id,
                type: "comment",
                message: `${req.user.username} deleted a comment on your post.`
            });

            // Send real-time notification
            const receiverSocketId = onlineUsers.get(post.author.toString());
            if (receiverSocketId) {
                io.to(receiverSocketId).emit("newNotification", {
                    postId: post._id,
                    type: "comment",
                    message: `${req.user.username} deleted a comment on your post.`,
                    user: req.user,
                });
            }
        }
    }

    // Delete comment
    await comment.deleteOne();

    // Response
    res.status(200).json({
        success: true,
        message: "Comment deleted successfully.",
    });
});