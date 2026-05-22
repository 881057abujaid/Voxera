import { X, ImagePlus, Send, Trash2, Type, Link2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { updatePost } from "../../services/post.service";
import toast from "react-hot-toast";

const EditPostModal = ({ isOpen, onClose, post, refetch }) => {
    const fileInputRef = useRef(null);

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(post?.image || null);

    const [title, setTitle] = useState(post?.title || "");
    const [content, setContent] = useState(post?.content || "");
    const [postType, setPostType] = useState(post?.postType || "text");
    const [link, setLink] = useState(post?.link || "");
    const [communityName, setCommunityName] = useState(post?.communityName || "");

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (post) {
            setTitle(post.title || "");
            setContent(post.content || "");
            setPostType(post.postType || "text");
            setLink(post.link || "");
            setCommunityName(post.communityName || "");
            setImagePreview(post.image || null);
        }
    }, [post]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("content", content);
            formData.append("postType", postType);
            if (link) formData.append("link", link);
            if (image) formData.append("image", image);
            if (communityName) formData.append("communityName", communityName);

            await updatePost(post._id, formData);
            toast.success("Post updated successfully!");
            if (refetch) refetch();
            onClose();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to update post");
        } finally {
            setLoading(false);
        }
    };

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center px-4 overflow-y-auto py-10">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-zinc-950/60 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", duration: 0.5 }}
                        className="relative w-full max-w-2xl rounded-[32px] border border-zinc-800 bg-zinc-900/90 backdrop-blur-2xl overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
                            <div>
                                <h2 className="text-xl font-bold text-white">Edit Post</h2>
                                <p className="text-xs text-zinc-500 mt-0.5">Update your post details</p>
                            </div>

                            <button
                                onClick={onClose}
                                className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
                            
                            {/* Post Type Selector */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Post Type</label>
                                <div className="flex gap-2">
                                    {[
                                        { id: "text", label: "Text", icon: Type },
                                        { id: "image", label: "Image", icon: ImagePlus },
                                        { id: "link", label: "Link", icon: Link2 }
                                    ].map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => setPostType(item.id)}
                                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                                postType === item.id 
                                                ? "bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20" 
                                                : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-700/50"
                                            }`}
                                        >
                                            <item.icon size={16} />
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Community</label>
                                    <input 
                                        type="text"
                                        placeholder="r/community"
                                        value={communityName}
                                        onChange={(e) => setCommunityName(e.target.value)}
                                        className="w-full h-11 px-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none placeholder:text-zinc-600 text-zinc-200 focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Title</label>
                                    <input
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="Post title"
                                        className="w-full h-11 px-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none placeholder:text-zinc-600 text-zinc-200 focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/10 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Content Textarea */}
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Content</label>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="Text (optional)"
                                    rows={4}
                                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-4 outline-none resize-none text-zinc-200 placeholder:text-zinc-600 focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all"
                                />
                            </div>

                            {/* Link Input */}
                            {postType === "link" && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Link</label>
                                    <input
                                        type="text"
                                        value={link}
                                        onChange={(e) => setLink(e.target.value)}
                                        placeholder="URL"
                                        className="w-full h-11 px-4 rounded-xl bg-zinc-900 border border-zinc-800 outline-none text-white placeholder:text-zinc-600 focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/10 transition-all"
                                    />
                                </div>
                            )}

                            {/* Image Upload Area */}
                            {postType === "image" && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider ml-1">Media</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        hidden
                                        ref={fileInputRef}
                                        onChange={handleImageChange}
                                    />

                                    {!imagePreview ? (
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current.click()}
                                            className="w-full h-40 rounded-xl border border-dashed border-zinc-800 bg-zinc-900 hover:bg-zinc-800/50 transition-all flex flex-col items-center justify-center gap-2 group"
                                        >
                                            <ImagePlus size={24} className="text-zinc-600 group-hover:text-zinc-400" />
                                            <span className="text-sm text-zinc-500">Add Image</span>
                                        </button>
                                    ) : (
                                        <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900">
                                            <img
                                                src={imagePreview}
                                                alt="preview"
                                                className="w-full max-h-60 object-contain"
                                            />
                                            <div className="absolute top-2 right-2 flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => fileInputRef.current.click()}
                                                    className="p-2 rounded-lg bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-all"
                                                >
                                                    <ImagePlus size={16} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={removeImage}
                                                    className="p-2 rounded-lg bg-red-500/80 backdrop-blur-md text-white hover:bg-red-600 transition-all"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-zinc-800 bg-zinc-900/50">
                            <button
                                onClick={onClose}
                                disabled={loading}
                                className="px-5 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            
                            <button
                                onClick={handleSubmit}
                                disabled={loading || !title.trim()}
                                className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 text-black text-sm font-bold hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-cyan-500/20"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <Send size={16} />
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default EditPostModal;
