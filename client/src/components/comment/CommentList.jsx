import useComments from "../../hooks/useComments";
import CommentCard from "./CommentCard";

const CommentList = ({ postId }) => {
    const { comments, loading, error, refetch } = useComments(postId);

    if (loading) {
        return (
            <div className="flex flex-col gap-4 animate-pulse">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-zinc-800 shrink-0" />
                        <div className="flex-1 h-20 rounded-2xl bg-zinc-800" />
                    </div>
                ))}
            </div>
        );
    }

    if (error) {
        return <div className="text-zinc-500 text-center py-4">{error}</div>;
    }

    if (!comments?.length) {
        return (
            <div className="text-center py-10">
                <p className="text-zinc-500 text-sm">No comments yet. Be the first to share your thoughts!</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6">
            {comments.map((comment) => (
                <CommentCard key={comment._id} comment={comment} refetch={refetch} />
            ))}
        </div>
    );
};

export default CommentList;