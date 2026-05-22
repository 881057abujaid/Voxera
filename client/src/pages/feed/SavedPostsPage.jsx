import { useEffect, useState } from "react";
import { getSavedPosts } from "../../services/save.service";
import FeedPostCard from "../../components/feed/FeedPostCard";
import { Bookmark, Inbox } from "lucide-react";

const SavedPostsPage = () => {
    const [savedPosts, setSavedPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchSavedPosts = async () => {
        try {
            setLoading(true);
            const data = await getSavedPosts();
            const fetchedSaves = data.saves || [];
            setSavedPosts(fetchedSaves.map(s => s.post).filter(p => p !== null));
        } catch (error) {
            console.error("Failed to fetch saved posts", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSavedPosts();
    }, []);

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 rounded-[24px] bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/5">
                    <Bookmark size={28} fill="currentColor" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-white">Saved Posts</h1>
                    <p className="text-zinc-500">Posts you've bookmarked for later</p>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 rounded-[32px] bg-zinc-900 animate-pulse border border-zinc-800" />
                    ))}
                </div>
            ) : savedPosts.length > 0 ? (
                <div className="flex flex-col gap-6">
                    {savedPosts.map((post) => (
                        <FeedPostCard key={post._id} post={post} refetch={fetchSavedPosts} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-zinc-900/30 rounded-[40px] border border-dashed border-zinc-800 flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-700">
                        <Inbox size={40} />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-zinc-300">No saved posts</h3>
                        <p className="text-zinc-500 max-w-xs mx-auto mt-2 text-sm">
                            Click the bookmark icon on any post to save it here for quick access.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SavedPostsPage;
