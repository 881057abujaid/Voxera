import { Pencil, MapPin, Link as linkIcon } from "lucide-react";

const ProfileHeader = () => {
    return (
        <section className="relative overflow-hidden rounded-[32px] border border-zinc-800 bg-zinc-900/70">
            {/* Banner */}
            <div className="h-48 bg-gradient-to-br from-cyan-500/20 via-violet-500/10 to-zinc-900" />
            {/* Content */}
            <div className="px-8 pb-8">
                {/* Avatar */}
                <div className="mt-16 flex items-end justify-between">
                    <div className="w-32 h-32 rounded-[28px] overflow-hidden border-4 border-zinc-900 bg-zinc-800 shadow-2xl">
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e" alt="avatar" className="w-full h-full object-cover" />
                    </div>
                    {/* Edit Button */}
                    <button
                        className="flex items-center gap-2 px-5 h-12 rounded-xl border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 transition-colors"
                    >
                        <Pencil size={18} />
                        <span className="text-sm font-medium">Edit Profile</span>
                    </button>
                </div>

                {/* User Info */}
                <div className="mt-6">
                    <h1 className="text-4xl font-black tracking-tight">Abdullah</h1>
                    <p className="text-zinc-500">@abdullah</p>
                    <p className="mt-5 max-w-2xl text-zinc-300 leading-relaxed">
                        Building Voxera with a premium modern frontend architecture and scalable backend systems.
                    </p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-5 mt-6 text-sm text-zinc-500">
                        <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            <span>Delhi, India</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <linkIcon size={16} />
                            <a href="#" className="hover:text-white transition-colors">voxera.app</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProfileHeader;