import { Clock, MoreHorizontal, User as UserIcon, Pencil, Trash2, X, Check } from "lucide-react";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { deleteComment, updateComment } from "../../services/comment.service";
import toast from "react-hot-toast";

const CommentCard = ({ comment, refetch }) => {
    const { user } = useAuth();
    const [showMenu, setShowMenu] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(comment?.text || "");
    const [loading, setLoading] = useState(false);

    const isOwner = user?._id?.toString() === comment?.author?._id?.toString();

    const handleDelete = async () => {
        if (!window.confirm("Delete this comment?")) return;
        try {
            await deleteComment(comment._id);
            toast.success("Deleted");
            if (refetch) refetch();
        } catch (error) {
            toast.error("Failed to delete");
        }
    };

    const handleUpdate = async () => {
        if (!editText.trim()) return;
        try {
            setLoading(true);
            await updateComment(comment._id, editText);
            toast.success("Updated");
            setIsEditing(false);
            if (refetch) refetch();
        } catch (error) {
            toast.error("Failed to update");
        } finally {
            setLoading(false);
        }
    };

    if (!comment) return null;
    return (
        <div className="flex gap-4 group">
            {/* Avatar */}
            <div className="w-10 h-10 rounded-xl bg-zinc-800 shrink-0 overflow-hidden border border-zinc-700/50">
                {comment.author?.avatar ? (
                    <img src={comment.author.avatar} alt="avatar" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-500">
                        <UserIcon size={18} />
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex-1">
                <div className="rounded-[24px] border border-zinc-800 bg-zinc-950/30 p-5 group-hover:border-zinc-700/50 transition-all relative">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-zinc-100 hover:text-cyan-400 cursor-pointer transition-colors">
                                {comment.author?.username || "Anonymous"}
                            </span>
                            <span className="text-[10px] text-zinc-500">•</span>
                            <span className="text-[11px] text-zinc-500 flex items-center gap-1">
                                <Clock size={10} />
                                {new Date(comment.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            </span>
                        </div>
                        
                        {isOwner && (
                            <div className="relative">
                                <button 
                                    onClick={() => setShowMenu(!showMenu)}
                                    className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <MoreHorizontal size={14} />
                                </button>

                                {showMenu && (
                                    <>
                                        <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                                        <div className="absolute right-0 mt-1 w-32 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl p-1 z-20">
                                            <button 
                                                onClick={() => { setIsEditing(true); setShowMenu(false); }}
                                                className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs font-bold text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all"
                                            >
                                                <Pencil size={12} /> Edit
                                            </button>
                                            <button 
                                                onClick={handleDelete}
                                                className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all"
                                            >
                                                <Trash2 size={12} /> Delete
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    {isEditing ? (
                        <div className="space-y-3">
                            <textarea 
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-zinc-200 outline-none focus:border-cyan-500/50 transition-all min-h-[80px]"
                            />
                            <div className="flex justify-end gap-2">
                                <button 
                                    onClick={() => setIsEditing(false)}
                                    className="p-2 rounded-xl hover:bg-zinc-800 text-zinc-500 transition-all"
                                    disabled={loading}
                                >
                                    <X size={16} />
                                </button>
                                <button 
                                    onClick={handleUpdate}
                                    className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all"
                                    disabled={loading}
                                >
                                    <Check size={16} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-zinc-300 leading-relaxed">
                            {comment.text}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommentCard;
