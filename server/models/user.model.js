import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: 3,
        maxLength: 20,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
    },
    avatar: {
        type: String,
        default: "",
    },
    bio: {
        type: String,
        default: "",
        maxLength: 200
    },
    karma: {
        type: Number,
        default: 0,
    },
    refreshToken: {
        type: String,
        default: "",
    },
    communities: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Community",
    }],
},
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;