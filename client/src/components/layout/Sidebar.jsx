import { Home, Flame, Bell, User, MessageCircle, Bookmark, Compass, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import CommunityList from "./CommunityList";
import useAuth from "../../hooks/useAuth";

const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Flame, label: "Trending", path: "/trending" },
    { icon: MessageCircle, label: "Messages", path: "/messages" },
    { icon: Bell, label: "Notifications", path: "/notifications" },
    { icon: Bookmark, label: "Saved", path: "/saved" },
    { icon: Compass, label: "Explore Communities", path: "/communities" },
    { icon: User, label: "Profile", path: "/profile" },
];

const Sidebar = () => {
    const { logout } = useAuth();
    return (
        <aside className="hidden lg:flex fixed inset-y-0 left-0 w-72 bg-zinc-950/90 backdrop-blur-xl border-r border-zinc-800 flex-col z-50">
            <div className="flex flex-col h-full px-6 py-8">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 overflow-hidden shrink-0">
                        <img src="/logo.png" alt="logo" className="w-full h-full object-cover scale-92 rounded-xl" />
                    </div>
                    <h1 className="text-2xl font-black tracking-tight text-white leading-5">Voxera <br /><span className="text-[10px] tracking-[1.2px] text-zinc-500 uppercase">connect. discuss. thrive.</span></h1>
                </div>

                {/* Navigation */}
                <nav className="flex flex-col gap-2">
                    {navItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={index}
                                to={item.path}
                                className={({ isActive }) => `flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 group w-full text-left ${isActive ? "bg-zinc-900 text-white border border-zinc-800 scale-105 cursor-pointer" : "text-zinc-400 hover:bg-zinc-900 hover:text-white hover:scale-105"}`}
                            >
                                <Icon size={22} className="transition-transform duration-200 group-hover:scale-110" />
                                <span className="font-medium">{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Communities Section */}
                <div className="mt-8 pt-8 border-t border-zinc-800/50 flex-1 overflow-y-auto">
                    <CommunityList />
                </div>

                {/* Logout Button */}
                <button 
                    onClick={logout}
                    className="flex items-center gap-4 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all mt-auto group"
                >
                    <LogOut size={22} className="group-hover:scale-110 transition-transform" />
                    <span className="font-bold">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;