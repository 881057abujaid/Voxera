import { useState } from "react";
import { useParams } from "react-router-dom";
import useCommunity from "../../hooks/useCommunity";
import FeedPostCard from "../../components/feed/FeedPostCard";
import usePosts from "../../hooks/usePosts";
import { Users, Shield, Calendar, Trash2, Settings } from "lucide-react";
import { toggleJoinCommunity, deleteCommunity } from "../../services/community.service";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import EditCommunityModal from "../../components/community/EditCommunityModal";

const CommunityPage = () => {
    const { name } = useParams();
    const { community, loading: communityLoading, error: communityError, refetch: refetchCommunity } = useCommunity(name);
    const { posts, loading: postsLoading, refetch: refetchPosts } = usePosts({ communityName: name });
    const { user, refreshUser } = useAuth();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [buttonHover, setButtonHover] = useState(false);
    const navigate = useNavigate();

    const isMember = user?.communities?.some(c => c.toString() === community?._id?.toString());
    const isCreator = user?._id?.toString() === community?.creator?._id?.toString();

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this community? This action cannot be undone.")) {
            try {
                await deleteCommunity(community._id);
                toast.success("Community deleted successfully");
                navigate("/");
            } catch (error) {
                toast.error(error.response?.data?.message || "Failed to delete community");
            }
        }
    };

    const handleJoin = async () => {
        try {
            await toggleJoinCommunity(community._id);
            toast.success(isMember ? "Left community" : "Joined community");
            await refreshUser();
            refetchCommunity();
        } catch (error) {
            toast.error(error.response?.data?.message || "Action failed");
        }
    };

    if (communityLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (communityError || !community) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-zinc-400">{communityError || "Community not found"}</h2>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            {/* Banner & Header */}
            <div className="relative rounded-[40px] overflow-hidden bg-zinc-900 border border-zinc-800 mb-8 shadow-2xl">
                <div className="h-48 md:h-64 bg-gradient-to-r from-cyan-600/20 to-violet-600/20 relative">
                    {community.banner && (
                        <img src={community.banner} alt="banner" className="w-full h-full object-cover opacity-60" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                </div>
                
                <div className="px-8 pb-8 -mt-12 relative flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
                        <div className="w-32 h-32 rounded-[32px] bg-gradient-to-br from-cyan-400 to-violet-500 p-1 shadow-2xl">
                            <div className="w-full h-full rounded-[28px] bg-zinc-900 overflow-hidden">
                                {community.avatar ? (
                                    <img src={community.avatar} alt="avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-4xl font-black text-zinc-800">
                                        {community.name[0].toUpperCase()}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="pb-2">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">
                                {community.title}
                            </h1>
                            <p className="text-zinc-400 font-medium text-lg">c/{community.name}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {isCreator && (
                            <>
                                <button 
                                    onClick={() => setIsEditModalOpen(true)}
                                    className="p-3 rounded-2xl bg-zinc-800 text-zinc-400 hover:text-white transition-all border border-zinc-700/50"
                                    title="Community Settings"
                                >
                                    <Settings size={20} />
                                </button>
                                <button 
                                    onClick={handleDelete}
                                    className="p-3 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all border border-red-500/20"
                                    title="Delete Community"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </>
                        )}
                        <button 
                            onClick={handleJoin}
                            onMouseEnter={() => setButtonHover(true)}
                            onMouseLeave={() => setButtonHover(false)}
                            className={`h-12 px-8 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-lg ${isMember ? "bg-zinc-800 text-white border border-zinc-700 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20" : "bg-white text-black shadow-white/10"}`}
                        >
                            {isMember ? (buttonHover ? "Leave" : "Joined") : "Join Community"}
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Feed */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {postsLoading ? (
                        [1, 2, 3].map(i => (
                            <div key={i} className="h-64 rounded-[32px] bg-zinc-900 animate-pulse border border-zinc-800" />
                        ))
                    ) : posts.length > 0 ? (
                        posts.map(post => (
                            <FeedPostCard key={post._id} post={post} refetch={refetchPosts} />
                        ))
                    ) : (
                        <div className="text-center py-20 bg-zinc-900/50 rounded-[32px] border border-dashed border-zinc-800">
                            <p className="text-zinc-500">No posts in this community yet.</p>
                        </div>
                    )}
                </div>

                {/* Sidebar Info */}
                <div className="flex flex-col gap-6">
                    <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[32px] p-6 sticky top-24">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Shield size={18} className="text-cyan-400" />
                            About Community
                        </h3>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            {community.description || "Welcome to the community!"}
                        </p>
                        
                        <div className="space-y-4 pt-6 border-t border-zinc-800">
                            <div className="flex items-center justify-between">
                                <span className="text-zinc-500 text-sm flex items-center gap-2">
                                    <Users size={16} /> Members
                                </span>
                                <span className="font-bold text-zinc-200">{community.membersCount || 0}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-zinc-500 text-sm flex items-center gap-2">
                                    <Calendar size={16} /> Created
                                </span>
                                <span className="font-bold text-zinc-200">
                                    {new Date(community.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <EditCommunityModal 
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                community={community}
                onUpdate={refetchCommunity}
            />
        </div>
    );
};

export default CommunityPage;
