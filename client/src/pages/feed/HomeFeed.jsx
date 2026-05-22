import FeedPostCard from "../../components/feed/FeedPostCard";
import usePosts from "../../hooks/usePosts";

const HomeFeed = () => {
    const { posts, loading, error, refetch } = usePosts();
    
    if (loading) {
        return (
            <div className="text-zinc-500 text-center py-20">
                Loading feed...
            </div>
        );
    }

    if (error) {
        return (
            <div className="tex-red-400 text-center py-20">{error}</div>
        );
    }

    // Handle no posts case
    if (!posts.length) {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-black">No posts yet</h2>
                <p className="text-zinc-500 mt-3">Be the first one to post!</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto flex flex-col gap-5">
            {posts.map((post) => (
                <FeedPostCard key={post._id} post={post} refetch={refetch} />
            ))}
        </div>
    );
};

export default HomeFeed;