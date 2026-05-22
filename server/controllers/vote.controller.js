import { io, onlineUsers } from "../server.js";
import Vote from "../models/vote.model.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";
import Notification from "../models/notification.model.js";
import asyncHandler from "../middlewares/asyncHandler.js";

export const votePost = asyncHandler(async (req, res) => {
    const { postId, voteType } = req.body;

    // Validation
    if (!postId || !voteType) {
        res.status(400);
        throw new Error("Post Id and Vote Type are required");
    }

    // Check ii post exist
    const post = await Post.findById(postId);
    if (!post) {
        res.status(404);
        throw new Error("Post not found");
    }

    // Check if user already voted
    const existingVote = await Vote.findOne({
        user: req.user._id,
        post: postId,
    });

    // CASE 1: User already voted for the same type
    if (existingVote && existingVote.voteType === voteType) {
        // Remove the vote
        await existingVote.deleteOne();

        // Update post count
        if (voteType === "upvote") {
            post.upvotes -= 1;

            // Add karma to user
            const author = await User.findById(post.author);
            author.karma -= 1;
            await author.save();

            // Prevent self notifications
            if (post.author.toString() !== req.user._id.toString()) {
                // Create a notification for the author
                await Notification.create({
                    recipient: post.author,
                    sender: req.user._id,
                    post: postId,
                    type: voteType,
                    message: `${req.user.username} unvoted on your post.`
                });

                // Send real-time notification
                const receiverSocketId = onlineUsers.get(post.author.toString());
                if (receiverSocketId) {
                    io.to(receiverSocketId).emit("newNotification", {
                        postId: post._id,
                        type: "vote",
                        message: `${req.user.username} unvoted on your post.`,
                        user: req.user,
                    });
                }
            }
        } else {
            post.downvotes -= 1;

            // Add karma to user
            const author = await User.findById(post.author);
            author.karma -= 1;
            await author.save();

            // Prevent self notifications
            if (post.author.toString() !== req.user._id.toString()) {
                // Create a notification for the author
                await Notification.create({
                    recipient: post.author,
                    sender: req.user._id,
                    post: postId,
                    type: voteType,
                    message: `${req.user.username} unvoted on your post.`
                });

                // Send real-time notification
                const receiverSocketId = onlineUsers.get(post.author.toString());
                if (receiverSocketId) {
                    io.to(receiverSocketId).emit("newNotification", {
                        postId: post._id,
                        type: "vote",
                        message: `${req.user.username} unvoted on your post.`,
                        user: req.user,
                    });
                }
            }
        }

        await post.save();

        // Response
        return res.status(200).json({
            success: true,
            message: "Vote removed successfully.",
        });
    }

    // CASE 2: User switching vote
    if (existingVote) {
        if (existingVote.voteType === "upvote") {
            post.upvotes -= 1;

            // Add karma to user
            const author = await User.findById(post.author);
            author.karma -= 1;
            await author.save();

            if (post.author.toString() !== req.user._id.toString()) {
                // Create a notification for the author
                await Notification.create({
                    recipient: post.author,
                    sender: req.user._id,
                    post: postId,
                    type: voteType,
                    message: `${req.user.username} switched their vote on your post.`
                });

                // Send real-time notification
                const receiverSocketId = onlineUsers.get(post.author.toString());
                if (receiverSocketId) {
                    io.to(receiverSocketId).emit("newNotification", {
                        postId: post._id,
                        type: "vote",
                        message: `${req.user.username} switched their vote on your post.`,
                        user: req.user,
                    });
                }
            }
        } else {
            post.downvotes -= 1;

            // Add karma to user
            const author = await User.findById(post.author);
            author.karma -= 1;
            await author.save();

            if (post.author.toString() !== req.user._id.toString()) {
                // Create a notification for the author
                await Notification.create({
                    recipient: post.author,
                    sender: req.user._id,
                    post: postId,
                    type: voteType,
                    message: `${req.user.username} switched their vote on your post.`
                });

                // Send real-time notification
                const receiverSocketId = onlineUsers.get(post.author.toString());
                if (receiverSocketId) {
                    io.to(receiverSocketId).emit("newNotification", {
                        postId: post._id,
                        type: "vote",
                        message: `${req.user.username} switched their vote on your post.`,
                        user: req.user,
                    });
                }
            }
        }

        // Update the vote
        existingVote.voteType = voteType;
        await existingVote.save();
    } else {
        // CASE 3: New vote
        await Vote.create({
            user: req.user._id,
            post: postId,
            voteType,
        });
    }

    // Add new vote count
    if (voteType === "upvote") {
        post.upvotes += 1;

        // Add karma to user
        const author = await User.findById(post.author);
        author.karma += 1;
        await author.save();

        // Prevent self notifications
        if (post.author.toString() !== req.user._id.toString()) {
            // Create a notification for the author
            await Notification.create({
                recipient: post.author,
                sender: req.user._id,
                post: postId,
                type: voteType,
                message: `${req.user.username} upvoted on your post.`
            });

            // Send real-time notification
            const receiverSocketId = onlineUsers.get(post.author.toString());
            if (receiverSocketId) {
                io.to(receiverSocketId).emit("newNotification", {
                    postId: post._id,
                    type: "vote",
                    message: `${req.user.username} upvoted on your post.`,
                    user: req.user,
                });
            }
        }
    } else {
        post.downvotes += 1;

        // Add karma to user
        const author = await User.findById(post.author);
        author.karma -= 1;
        await author.save();

        // Prevent self notifications
        if (post.author.toString() !== req.user._id.toString()) {
            // Create a notification for the author
            await Notification.create({
                recipient: post.author,
                sender: req.user._id,
                post: postId,
                type: voteType,
                message: `${req.user.username} downvoted on your post.`
            });

            // Send real-time notification
            const receiverSocketId = onlineUsers.get(post.author.toString());
            if (receiverSocketId) {
                io.to(receiverSocketId).emit("newNotification", {
                    postId: post._id,
                    type: "vote",
                    message: `${req.user.username} downvoted on your post.`,
                    user: req.user,
                });
            }
        }
    }

    await post.save();

    // Response
    res.status(200).json({
        success: true,
        message: `Post ${voteType}d successfully.`,
        post,
    });
});