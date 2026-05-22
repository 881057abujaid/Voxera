import { useParams } from "react-router-dom";
import FeedPostCard from "../../components/feed/FeedPostCard";
import CommentSection from "../../components/comment/CommentSection";
import useSinglePost from "../../hooks/useSinglePost";

const SinglePostPage = () => {
    const { postId } = useParams();
    const { post, loading, error, refetch } = useSinglePost(postId);

    if (loading) {
        return (
            <div className="text-center py-20 text-zinc-500">
                Loading post...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20 text-zinc-500">{error}</div>
        );
    }

    if (!post) return null;

    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
            <FeedPostCard post={post} refetch={refetch}/>
            <CommentSection postId={post._id} refetch={refetch} />
        </div>
    );
};

export default SinglePostPage;