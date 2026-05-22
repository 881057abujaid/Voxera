import CommentComposer from "./CommentComposer";
import CommentList from "./CommentList";

const CommentSection = ({ postId, refetch }) => {
    return (
        <section className="rounded-[32px] border border-zinc-800 bg-zinc-900/70 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black tracking-tight">Comments</h2>
                
            </div>
            {/* Comment Composer */}
            <CommentComposer postId={postId} refetch={refetch} />
            
            {/* Comment List */}
            <CommentList postId={postId} refetch={refetch} />
        </section>
    );
};

export default CommentSection;