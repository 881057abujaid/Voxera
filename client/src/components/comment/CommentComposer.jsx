import { useState } from "react";
import { SendHorizonal, User as UserIcon } from "lucide-react";
import { createComment } from "../../services/comment.service";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const CommentComposer = ({ postId, refetch }) => {
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const handleSubmit = async () => {
        if (!content.trim()) return;

        try {
            setLoading(true);
            await createComment(postId, content);
            setContent("");
            toast.success("Comment posted!");
            if (refetch) refetch();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to post comment");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex gap-4 p-6 bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[28px] mb-8">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 p-[2px] shrink-0 hidden md:block">
                <div className="w-full h-full rounded-[14px] bg-zinc-900 overflow-hidden">
                    {user?.avatar ? (
                        <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-500">
                            <UserIcon size={20} />
                        </div>
                    )}
                </div>
            </div>

            {/* Input Area */}
            <div className="flex-1 flex flex-col gap-4">
                <div className="relative group">
                    <textarea
                        rows={3}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="What are your thoughts?"
                        className="w-full bg-zinc-950/50 border border-zinc-800/50 rounded-[20px] p-5 outline-none resize-none placeholder:text-zinc-600 text-zinc-100 focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/5 transition-all"
                    />
                    
                    <div className="flex justify-end items-center mt-2">
                        <button
                            onClick={handleSubmit}
                            disabled={loading || !content.trim()}
                            className="h-11 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/10"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <SendHorizonal size={18} />
                                    <span>Comment</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommentComposer;