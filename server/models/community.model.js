import mongoose from "mongoose";

const communitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50,
    },
    description: {
        type: String,
        default: "",
        maxlength: 500,
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    membersCount: {
        type: Number,
        default: 1,
    },
    avatar: {
        type: String,
        default: "",
    },
    banner: {
        type: String,
        default: "",
    },
    postsCount: {
        type: Number,
        default: 0,
    },
},
    { timestamps: true }
);

// Add index for better performance
communitySchema.index({ title: "text" });

const Community = mongoose.model("Community", communitySchema);
export default Community;