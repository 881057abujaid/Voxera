import { useState } from "react";
import { X, Loader2, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createCommunity } from "../../services/community.service";
import toast from "react-hot-toast";

const CreateCommunityModal = ({ isOpen, onClose, onCreated }) => {
    const [name, setName] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Basic name validation
        if (name.includes(" ")) {
            return toast.error("Community name cannot contain spaces");
        }

        setLoading(true);
        try {
            const data = await createCommunity({ name: name.toLowerCase(), title, description });
            toast.success("Community created successfully!");
            if (onCreated) onCreated(data.community);
            onClose();
            // Clear fields
            setName("");
            setTitle("");
            setDescription("");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create community");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-[32px] overflow-hidden shadow-2xl"
                >
                    <div className="px-8 py-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50">
                        <div className="flex items-center gap-3">
                            <Users size={20} className="text-cyan-400" />
                            <h2 className="text-xl font-black text-white">Create a Community</h2>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-xl transition-colors">
                            <X size={20} className="text-zinc-500" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-zinc-400 ml-1">Community Name</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-bold">c/</span>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl pl-10 pr-5 py-4 text-zinc-100 outline-none focus:border-cyan-500/50 transition-all"
                                    placeholder="memes"
                                    required
                                />
                            </div>
                            <p className="text-[10px] text-zinc-500 ml-1">Unique name, no spaces. Example: memes, gaming, tech.</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-zinc-400 ml-1">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-zinc-100 outline-none focus:border-cyan-500/50 transition-all"
                                placeholder="The Best Memes Ever"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-zinc-400 ml-1">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-zinc-100 outline-none focus:border-cyan-500/50 transition-all resize-none"
                                placeholder="What is this community about?"
                            />
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-14 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-black flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-lg shadow-cyan-500/10"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    "Create Community"
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CreateCommunityModal;
