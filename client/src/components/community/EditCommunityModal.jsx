import { useState } from "react";
import { X, Camera, Image as ImageIcon, Loader2 } from "lucide-react";
import { updateCommunity } from "../../services/community.service";
import toast from "react-hot-toast";

const EditCommunityModal = ({ isOpen, onClose, community, onUpdate }) => {
    const [title, setTitle] = useState(community?.title || "");
    const [description, setDescription] = useState(community?.description || "");
    const [avatar, setAvatar] = useState(null);
    const [banner, setBanner] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            if (avatar) formData.append("avatar", avatar);
            if (banner) formData.append("banner", banner);

            await updateCommunity(community._id, formData);
            toast.success("Community updated successfully!");
            if (onUpdate) onUpdate();
            onClose();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update community");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-xl rounded-[32px] overflow-hidden shadow-2xl relative z-10">
                <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                    <h2 className="text-xl font-black text-white">Community Settings</h2>
                    <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-xl transition-all">
                        <X size={20} className="text-zinc-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto scrollbar-hide">
                    {/* Banner Upload */}
                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Banner Image</label>
                        <div className="relative h-32 rounded-2xl bg-zinc-800 overflow-hidden border border-zinc-700/50 group">
                            {(banner || community?.banner) ? (
                                <img 
                                    src={banner ? URL.createObjectURL(banner) : community.banner} 
                                    alt="banner" 
                                    className="w-full h-full object-cover opacity-60" 
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                    <ImageIcon size={32} />
                                </div>
                            )}
                            <label className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all bg-black/40">
                                <Camera size={24} className="text-white" />
                                <input 
                                    type="file" 
                                    hidden 
                                    accept="image/*" 
                                    onChange={(e) => setBanner(e.target.files[0])} 
                                />
                            </label>
                        </div>
                    </div>

                    {/* Avatar Upload */}
                    <div className="flex items-center gap-6">
                        <div className="relative w-24 h-24 rounded-[32px] bg-zinc-800 border-4 border-zinc-900 overflow-hidden group shrink-0">
                            {(avatar || community?.avatar) ? (
                                <img 
                                    src={avatar ? URL.createObjectURL(avatar) : community.avatar} 
                                    alt="avatar" 
                                    className="w-full h-full object-cover opacity-60" 
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                    <Camera size={20} />
                                </div>
                            )}
                            <label className="absolute inset-0 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all bg-black/40">
                                <input 
                                    type="file" 
                                    hidden 
                                    accept="image/*" 
                                    onChange={(e) => setAvatar(e.target.files[0])} 
                                />
                                <Camera size={20} className="text-white" />
                            </label>
                        </div>
                        <div className="flex-1">
                            <label className="text-xs font-black uppercase tracking-widest text-zinc-500 block mb-2">Display Title</label>
                            <input 
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 outline-none focus:border-cyan-500/50 transition-all"
                                placeholder="Enter community title..."
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-500">Description</label>
                        <textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-4 py-3 text-sm text-zinc-200 outline-none focus:border-cyan-500/50 transition-all min-h-[120px]"
                            placeholder="Describe your community..."
                        />
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="flex-1 h-12 rounded-2xl border border-zinc-800 text-zinc-400 font-bold hover:bg-zinc-800 transition-all"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            disabled={loading}
                            className="flex-[2] h-12 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-black hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditCommunityModal;
