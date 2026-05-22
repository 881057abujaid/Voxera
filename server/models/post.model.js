import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 300,
    },
    content: {
        type: String,
        default: "",
        maxlength: 5000,
    },
    postType: {
        type: String,
        enum: ["text", "image", "link"],
        default: "text",
    },
    image: {
        type: String,
        default: "",
    },
    link: {
        type: String,
        default: "",
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    community: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Community",
        required: true,
    },
    upvotes: {
        type: Number,
        default: 0,
    },
    downvotes: {
        type: Number,
        default: 0,
    },
    commentsCount: {
        type: Number,
        default: 0,
    },
},
    { timestamps: true }
);

// Add index for better performance
postSchema.index({ createdAt: -1 });
postSchema.index({ upvotes: -1 });
postSchema.index({ title: "text" });
postSchema.index({ content: "text" });

const Post = mongoose.model("Post", postSchema);
export default Post;