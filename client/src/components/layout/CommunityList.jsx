import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCommunities } from "../../services/community.service";
import { Hash, TrendingUp, Plus } from "lucide-react";
import CreateCommunityModal from "../community/CreateCommunityModal";

const CommunityList = () => {
    const [communities, setCommunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchCommunities = async () => {
            try {
                const data = await getCommunities();
                setCommunities(data.communities.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch communities", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCommunities();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col gap-3 mt-6 animate-pulse">
                {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center gap-3 px-4">
                        <div className="w-8 h-8 rounded-lg bg-zinc-800" />
                        <div className="h-4 w-24 bg-zinc-800 rounded-md" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-1 mt-6">
            <div className="px-4 mb-2 flex items-center justify-between">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[1.5px]">Communities</span>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="p-1 hover:bg-zinc-800 rounded-md text-zinc-600 hover:text-cyan-400 transition-colors"
                    title="Create Community"
                >
                    <Plus size={14} />
                </button>
            </div>
            {communities.map((community) => (
                <Link
                    key={community._id}
                    to={`/c/${community.name}`}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-zinc-900 transition-all group"
                >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 group-hover:text-cyan-400 group-hover:border-cyan-500/20 transition-all overflow-hidden">
                        {community.avatar ? (
                            <img src={community.avatar} alt={community.name} className="w-full h-full object-cover" />
                        ) : (
                            <Hash size={16} />
                        )}
                    </div>
                    <span className="text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">
                        c/{community.name}
                    </span>
                </Link>
            ))}

            <CreateCommunityModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreated={(newComm) => setCommunities([newComm, ...communities.slice(0, 4)])}
            />
        </div>
    );
};

export default CommunityList;
