import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import { getMyPosts } from "../../services/user.service";
import FeedPostCard from "../../components/feed/FeedPostCard";
import { User as UserIcon, Flame, Mail, Calendar, Settings2 } from "lucide-react";
import EditProfileModal from "../../components/profile/EditProfileModal";

const ProfilePage = () => {
    const { user, refreshUser } = useAuth();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const [error, setError] = useState(null);

    const fetchUserPosts = async () => {
        if (!user?._id) return;
        try {
            setLoading(true);
            setError(null);
            const data = await getMyPosts(user._id);
            setPosts(data.posts || []);
        } catch (error) {
            console.error("Failed to fetch user posts", error);
            setError("Failed to load your posts. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?._id) {
            fetchUserPosts();
        }
    }, [user?._id]);

    if (!user) {
        return (
            <div className="max-w-5xl mx-auto py-20 text-center">
                <div className="w-20 h-20 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-zinc-500 font-bold">Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto">
            {/* Profile Header */}
            <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[40px] p-8 mb-8">
                <div className="flex flex-col md:flex-row items-center md:items-end gap-8 text-center md:text-left">
                    {/* Avatar */}
                    <div className="w-40 h-40 rounded-[48px] bg-gradient-to-br from-cyan-400 to-violet-500 p-1 shadow-2xl">
                        <div className="w-full h-full rounded-[42px] bg-zinc-900 overflow-hidden flex items-center justify-center">
                            {user?.avatar ? (
                                <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                            ) : (
                                <UserIcon size={48} className="text-zinc-700" />
                            )}
                        </div>
                    </div>

                    <div className="flex-1 pb-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <div>
                                <h1 className="text-4xl font-black tracking-tight text-white">{user?.username}</h1>
                                <p className="text-zinc-500 font-medium">u/{user?.username}</p>
                            </div>
                            <button 
                                onClick={() => setIsEditModalOpen(true)}
                                className="flex items-center gap-2 px-6 h-12 rounded-2xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-all border border-zinc-700/50"
                            >
                                <Settings2 size={18} />
                                Edit Profile
                            </button>
                        </div>
                        
                        <p className="text-zinc-400 mb-6 max-w-2xl">
                            {user?.bio || "No bio yet. Tell the world who you are!"}
                        </p>

                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-6 border-t border-zinc-800/50">
                            <div className="flex items-center gap-2">
                                <Flame size={18} className="text-orange-500" />
                                <span className="font-black text-white">{user?.karma || 0}</span>
                                <span className="text-zinc-500 text-sm">Karma</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={18} className="text-cyan-500" />
                                <span className="text-zinc-300 text-sm">{user?.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={18} className="text-violet-500" />
                                <span className="text-zinc-500 text-sm">
                                    Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Posts Grid */}
            <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-black tracking-tight mb-2">My Posts</h2>
                {loading ? (
                    [1, 2, 3].map(i => (
                        <div key={i} className="h-64 rounded-[32px] bg-zinc-900 animate-pulse border border-zinc-800" />
                    ))
                ) : error ? (
                    <div className="text-center py-10 text-red-400 bg-red-400/10 rounded-3xl border border-red-400/20">
                        {error}
                    </div>
                ) : posts.length > 0 ? (
                    posts.map(post => (
                        <FeedPostCard key={post._id} post={post} refetch={fetchUserPosts} />
                    ))
                ) : (
                    <div className="text-center py-20 bg-zinc-900/30 rounded-[32px] border border-dashed border-zinc-800">
                        <p className="text-zinc-500">You haven't posted anything yet.</p>
                    </div>
                )}
            </div>

            <EditProfileModal 
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                user={user}
                onUpdate={refreshUser}
            />
        </div>
    );
};

export default ProfilePage;