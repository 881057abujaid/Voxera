import { Search, Plus } from "lucide-react";
import { useState } from "react";
import CreatePostModal from "../post/CreatePostModal";
import NotificationDropdown from "./NotificationDropdown";

const Topbar = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <header className="sticky top-0 h-20 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 lg:px-10 z-40">
            {/* Search */}
            <div className="hidden md:flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-2xl px-4 h-12 w-[320px] focus-within:border-cyan-500/50 transition-all">
                <Search size={18} className="text-zinc-500" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && searchQuery.trim()) {
                            window.location.href = `/search?q=${searchQuery}`;
                        }
                    }}
                    placeholder="Search posts or communities..."
                    className="bg-transparent outline-none text-sm flex-1 text-zinc-200 placeholder:text-zinc-500"
                />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
                <NotificationDropdown />
                
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-violet-500 px-5 h-12 rounded-2xl font-semibold text-black cursor-pointer shadow-lg shadow-cyan-500/10 hover:scale-105 transition-all duration-200"
                >
                    <Plus size={18} />
                    <span className="hidden sm:inline">Create Post</span>
                </button>
            </div>

            {/* Create Post Modal */}
            <CreatePostModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </header>
    );
};

export default Topbar;