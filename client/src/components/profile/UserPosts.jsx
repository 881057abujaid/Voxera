import FeedPostCard from "../feed/FeedPostCard";

const UserPosts = () => {
    return (
        <section className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black tracking-tight">
                    Recent Posts
                </h2>
            </div>
            <FeedPostCard />
            <FeedPostCard />
        </section>
    );
};

export default UserPosts;