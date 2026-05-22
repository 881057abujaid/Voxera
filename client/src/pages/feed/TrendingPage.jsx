import usePosts from "../../hooks/usePosts";
import FeedPostCard from "../../components/feed/FeedPostCard";
import { Flame, TrendingUp } from "lucide-react";

const TrendingPage = () => {
    const { posts, loading, refetch } = usePosts({ sort: "popular" });

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-[24px] bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shadow-lg shadow-orange-500/5">
                    <Flame size={28} fill="currentColor" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-white">Trending Now</h1>
                    <p className="text-zinc-500">Most popular discussions on Voxera</p>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 rounded-[32px] bg-zinc-900 animate-pulse border border-zinc-800" />
                    ))}
                </div>
            ) : posts.length > 0 ? (
                <div className="flex flex-col gap-6">
                    {posts.map((post) => (
                        <FeedPostCard key={post._id} post={post} refetch={refetch} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-zinc-900/30 rounded-[40px] border border-dashed border-zinc-800 flex flex-col items-center gap-4">
                    <TrendingUp size={40} className="text-zinc-700" />
                    <p className="text-zinc-500">No trending posts found yet.</p>
                </div>
            )}
        </div>
    );
};

export default TrendingPage;
