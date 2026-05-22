import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchPosts } from "../../services/post.service";
import { searchCommunities } from "../../services/community.service";
import FeedPostCard from "../../components/feed/FeedPostCard";
import { Link } from "react-router-dom";
import { Search as SearchIcon, Users } from "lucide-react";

const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");
    const [posts, setPosts] = useState([]);
    const [communities, setCommunities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            if (!query) return;
            try {
                setLoading(true);
                const [postData, communityData] = await Promise.all([
                    searchPosts(query),
                    searchCommunities(query)
                ]);
                setPosts(postData.posts);
                setCommunities(communityData.communities);
            } catch (error) {
                console.error("Search failed", error);
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, [query]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-[24px] bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500">
                    <SearchIcon size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-white">Search Results</h1>
                    <p className="text-zinc-500">Showing results for "{query}"</p>
                </div>
            </div>

            {/* Communities Results */}
            {communities.length > 0 && (
                <div className="mb-12">
                    <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Users size={18} className="text-cyan-400" />
                        Communities
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {communities.map((community) => (
                            <Link
                                key={community._id}
                                to={`/c/${community.name}`}
                                className="flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 p-[2px]">
                                    <div className="w-full h-full rounded-[10px] bg-zinc-900 overflow-hidden flex items-center justify-center">
                                        {community.avatar ? (
                                            <img src={community.avatar} alt="avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="font-black text-xs">c/</span>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">
                                        c/{community.name}
                                    </h3>
                                    <p className="text-xs text-zinc-500">{community.membersCount || 0} members</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Posts Results */}
            <div>
                <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <SearchIcon size={18} className="text-violet-400" />
                    Posts
                </h2>
                {posts.length > 0 ? (
                    <div className="flex flex-col gap-6">
                        {posts.map((post) => (
                            <FeedPostCard key={post._id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-zinc-900/30 rounded-[32px] border border-dashed border-zinc-800">
                        <p className="text-zinc-500">No posts found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
