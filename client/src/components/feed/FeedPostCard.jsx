import {
    ArrowBigUp,
    ArrowBigDown,
    MessageCircle,
    Bookmark,
    Share2,
    MoreHorizontal,
    Pencil,
    Trash2,
    Clock,
    User as UserIcon,
    ArrowUpRight
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { deletePost } from "../../services/post.service";
import { votePost } from "../../services/vote.service";
import { toggleSavePost } from "../../services/save.service";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import EditPostModal from "../post/EditPostModal";

const FeedPostCard = ({ post, refetch }) => {
    if (!post) return null;
    const [showMenu, setShowMenu] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const { user } = useAuth();

    const postAuthorId = post.author?._id || post.author;
    const currentUserId = user?._id || user?.id;
    const isOwner = currentUserId && postAuthorId && currentUserId.toString() === postAuthorId.toString();

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;
        setDeleting(true);
        try {
            await deletePost(post._id);
            toast.success("Post deleted successfully");
            if (refetch) refetch();
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to delete post");
        } finally {
            setDeleting(false);
            setShowMenu(false);
        }
    };

    const handleEdit = () => {
        setShowEditModal(true);
        setShowMenu(false);
    }

    const handleVote = async (voteType) => {
        try {
            await votePost(post._id, voteType);
            if (refetch) refetch();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to vote");
        }
    };

    const handleSave = async () => {
        try {
            await toggleSavePost(post._id);
            toast.success("Post saved!");
            setShowMenu(false);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to save post");
        }
    };

    return (
        <>
            <article className={`bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[32px] overflow-hidden hover:border-zinc-700/50 transition-all duration-300 group ${deleting ? "opacity-50 scale-95" : ""}`}>
                <div className="p-5 flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {/* Avatar */}
                            <Link to={`/profile/${post.author?.username}`} className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 p-[2px] shrink-0 hover:scale-105 transition-transform">
                                <div className="w-full h-full rounded-[14px] bg-zinc-900 overflow-hidden">
                                    {post.author?.avatar ? (
                                        <img src={post.author.avatar} alt="avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-500">
                                            <UserIcon size={20} />
                                        </div>
                                    )}
                                </div>
                            </Link>
                            <div>
                                <div className="flex items-center gap-2">
                                    <Link to={`/profile/${post.author?.username}`} className="font-bold text-zinc-100 hover:text-cyan-400 transition-colors">
                                        {post.author?.username || "Anonymous"}
                                    </Link>
                                    <span className="text-[10px] font-black bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 rounded-md tracking-wider">PRO</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                                    <span className="flex items-center gap-1"><Clock size={12} /> {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                    <span>•</span>
                                    <Link to={`/c/${post.community?.name || post.communityName}`} className="text-zinc-400 hover:text-violet-400 font-medium transition-colors">
                                        c/{post.community?.name || post.communityName}
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <button 
                                onClick={() => setShowMenu(!showMenu)}
                                className="p-2.5 rounded-xl hover:bg-zinc-800 transition-colors text-zinc-500 hover:text-white"
                            >
                                <MoreHorizontal size={20} />
                            </button>

                            <AnimatePresence>
                                {showMenu && (
                                    <>
                                        <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                                        <motion.div 
                                            initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                            className="absolute right-0 mt-2 w-48 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl p-1.5 z-20 backdrop-blur-xl"
                                        >
                                            <button className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all">
                                                <Share2 size={16} /> Share Post
                                            </button>
                                            <button 
                                                onClick={handleSave}
                                                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all"
                                            >
                                                <Bookmark size={16} /> Save Post
                                            </button>
                                            {isOwner && (
                                                <>
                                                    <div className="h-[1px] bg-zinc-800 my-1 mx-2" />
                                                    <button 
                                                        onClick={handleEdit}
                                                        className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all"
                                                    >
                                                        <Pencil size={16} /> Edit Post
                                                    </button>
                                                    <button 
                                                        onClick={handleDelete}
                                                        className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
                                                    >
                                                        <Trash2 size={16} /> Delete Post
                                                    </button>
                                                </>
                                            )}
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Content */}
                    <Link to={`/post/${post._id}`} className="block group/content">
                        <div className="space-y-3">
                            <h2 className="text-xl md:text-2xl font-black leading-tight tracking-tight text-zinc-100 group-hover/content:text-cyan-400 transition-colors">
                                {post.title}
                            </h2>
                            <p className="text-zinc-400 leading-relaxed text-[15px] line-clamp-3">
                                {post.content}
                            </p>
                        </div>
                    </Link>

                    {/* Image */}
                    {post.image && (
                        <Link to={`/post/${post._id}`} className="relative block rounded-[24px] overflow-hidden border border-zinc-800/50 group/img aspect-video md:aspect-[16/10]">
                            <img 
                                src={post.image}
                                alt="Post Media" 
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover/img:scale-105" 
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-2.5 rounded-xl text-white">
                                    <ArrowUpRight size={20} />
                                </div>
                            </div>
                        </Link>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-1 pt-4 border-t border-zinc-800/50">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center bg-zinc-800/40 rounded-2xl border border-zinc-800/50 p-1 group/vote shadow-inner">
                                <button 
                                    onClick={() => handleVote("upvote")}
                                    className={`p-2 rounded-xl transition-all hover:scale-110 active:scale-90 ${post.userVote === 'upvote' ? 'bg-cyan-500/20 text-cyan-400' : 'hover:bg-cyan-500/10 hover:text-cyan-400 text-zinc-400'}`}
                                >
                                    <ArrowBigUp size={22} fill={post.userVote === 'upvote' ? 'currentColor' : 'none'} />
                                </button>
                                <span className={`px-1 text-sm font-black min-w-[20px] text-center ${post.userVote === 'upvote' ? 'text-cyan-400' : post.userVote === 'downvote' ? 'text-red-400' : 'text-zinc-100'}`}>
                                    {(post.upvotes || 0) - (post.downvotes || 0)}
                                </span>
                                <button 
                                    onClick={() => handleVote("downvote")}
                                    className={`p-2 rounded-xl transition-all hover:scale-110 active:scale-90 ${post.userVote === 'downvote' ? 'bg-red-500/20 text-red-400' : 'hover:bg-red-500/10 hover:text-red-400 text-zinc-400'}`}
                                >
                                    <ArrowBigDown size={22} fill={post.userVote === 'downvote' ? 'currentColor' : 'none'} />
                                </button>
                            </div>
                            
                            <Link to={`/post/${post._id}`} className="flex items-center gap-2 px-4 py-2 hover:bg-zinc-800/50 rounded-2xl transition-all text-zinc-400 hover:text-zinc-100 hover:scale-105 active:scale-95 border border-transparent hover:border-zinc-800">
                                <MessageCircle size={20} />
                                <span className="text-sm font-bold">{post.commentsCount || 0}</span>
                            </Link>
                        </div>

                        <div className="flex items-center gap-1">
                            <button className="p-2.5 hover:bg-zinc-800/50 rounded-xl transition-all text-zinc-500 hover:text-white hover:rotate-12">
                                <Share2 size={18} />
                            </button>
                            <button 
                                onClick={handleSave}
                                className="p-2.5 hover:bg-zinc-800/50 rounded-xl transition-all text-zinc-500 hover:text-cyan-400 hover:scale-110"
                            >
                                <Bookmark size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </article>
            <EditPostModal 
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
                post={post}
                refetch={refetch}
            />
        </>
    );
};

export default FeedPostCard;