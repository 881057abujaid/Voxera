import { useEffect, useState } from "react";
import { getCommunities, toggleJoinCommunity } from "../../services/community.service";
import { Link } from "react-router-dom";
import { Hash, Users, Compass, Shield, ArrowRight } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const ExploreCommunitiesPage = () => {
    const [communities, setCommunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user, refreshUser } = useAuth();

    const fetchCommunities = async () => {
        try {
            setLoading(true);
            const data = await getCommunities();
            setCommunities(data.communities || []);
        } catch (error) {
            toast.error("Failed to fetch communities");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCommunities();
    }, []);

    const handleJoin = async (id) => {
        try {
            await toggleJoinCommunity(id);
            await refreshUser();
            toast.success("Success!");
        } catch (error) {
            toast.error("Action failed");
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-8">
            <div className="flex items-center gap-4 mb-10">
                <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                    <Compass size={32} />
                </div>
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-white">Explore Communities</h1>
                    <p className="text-zinc-500 font-medium">Find your tribe and start discussing.</p>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="h-64 rounded-[32px] bg-zinc-900 animate-pulse border border-zinc-800" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {communities.map((community) => {
                        const isMember = user?.communities?.includes(community._id);
                        return (
                            <div key={community._id} className="group relative bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[32px] overflow-hidden hover:border-zinc-700/50 transition-all hover:translate-y-[-4px]">
                                {/* Community Banner Placeholder or Color */}
                                <div className="h-24 bg-gradient-to-br from-cyan-900/20 to-violet-900/20" />
                                
                                <div className="p-6 -mt-12">
                                    <div className="flex items-end justify-between mb-4">
                                        <div className="w-20 h-20 rounded-2xl bg-zinc-900 border-4 border-zinc-950 overflow-hidden p-0.5">
                                            <div className="w-full h-full rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-zinc-500">
                                                {community.avatar ? (
                                                    <img src={community.avatar} alt="avatar" className="w-full h-full object-cover" />
                                                ) : (
                                                    <Hash size={24} />
                                                )}
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => handleJoin(community._id)}
                                            className={`h-10 px-6 rounded-xl text-sm font-bold transition-all ${isMember ? "bg-zinc-800 text-zinc-400 border border-zinc-700" : "bg-white text-black hover:scale-105"}`}
                                        >
                                            {isMember ? "Joined" : "Join"}
                                        </button>
                                    </div>

                                    <Link to={`/c/${community.name}`} className="block group/link">
                                        <h3 className="text-xl font-black text-white group-hover/link:text-cyan-400 transition-colors mb-1">
                                            {community.title}
                                        </h3>
                                        <p className="text-zinc-500 text-sm font-medium mb-3">c/{community.name}</p>
                                    </Link>

                                    <p className="text-zinc-400 text-sm line-clamp-2 mb-6 h-10">
                                        {community.description || "No description provided."}
                                    </p>

                                    <div className="flex items-center gap-4 pt-4 border-t border-zinc-800/50">
                                        <div className="flex items-center gap-2 text-zinc-500 text-xs">
                                            <Users size={14} />
                                            <span>{community.membersCount || 0} Members</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-zinc-500 text-xs">
                                            <Shield size={14} />
                                            <span>v/{community.creator?.username || "admin"}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default ExploreCommunitiesPage;
