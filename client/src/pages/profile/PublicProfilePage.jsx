import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPublicProfile, getUserPosts } from "../../services/user.service";
import FeedPostCard from "../../components/feed/FeedPostCard";
import { MapPin, Calendar, Link as LinkIcon, User as UserIcon } from "lucide-react";
import toast from "react-hot-toast";

const PublicProfilePage = () => {
    const { username } = useParams();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                const profileData = await getPublicProfile(username);
                setUser(profileData.user);
                
                const postsData = await getUserPosts(profileData.user._id);
                setPosts(postsData.posts || []);
            } catch (error) {
                toast.error("User not found");
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [username]);

    if (loading) {
        return (
            <div className="max-w-5xl mx-auto py-20 text-center">
                <div className="w-20 h-20 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-zinc-500 font-bold">Loading profile...</p>
            </div>
        );
    }

    if (!user) {
        return <div className="text-center py-20 text-zinc-500 text-2xl font-black">User not found</div>;
    }

    return (
        <div className="max-w-5xl mx-auto">
            {/* Profile Header */}
            <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[40px] overflow-hidden mb-8 shadow-2xl">
                <div className="h-48 bg-gradient-to-r from-cyan-600/20 to-violet-600/20 relative" />
                <div className="px-8 pb-8 -mt-16 relative">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
                            <div className="w-40 h-40 rounded-[40px] bg-zinc-900 border-8 border-zinc-950 overflow-hidden shadow-2xl p-1 bg-gradient-to-br from-cyan-400 to-violet-500">
                                <div className="w-full h-full rounded-[32px] bg-zinc-900 overflow-hidden">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-zinc-800 bg-zinc-900">
                                            <UserIcon size={60} />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="pb-4">
                                <h1 className="text-4xl font-black tracking-tight text-white mb-1">{user.username}</h1>
                                <p className="text-zinc-500 font-medium">u/{user.username}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <p className="text-zinc-300 leading-relaxed text-lg font-medium">
                                {user.bio || "This user hasn't added a bio yet."}
                            </p>
                            <div className="flex flex-wrap gap-4 mt-6 text-sm text-zinc-500 font-bold uppercase tracking-wider">
                                <span className="flex items-center gap-2"><Calendar size={16} className="text-cyan-500" /> Joined {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}</span>
                                <span className="flex items-center gap-2"><div className="w-2 h-2 bg-violet-500 rounded-full" /> {user.karma || 0} Karma</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Posts */}
            <div className="space-y-6">
                <h2 className="text-2xl font-black tracking-tight text-white px-4">Posts</h2>
                {posts.length > 0 ? (
                    posts.map(post => (
                        <FeedPostCard key={post._id} post={post} />
                    ))
                ) : (
                    <div className="text-center py-20 bg-zinc-900/40 rounded-[40px] border border-dashed border-zinc-800">
                        <p className="text-zinc-500 font-bold">No posts to show.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PublicProfilePage;
