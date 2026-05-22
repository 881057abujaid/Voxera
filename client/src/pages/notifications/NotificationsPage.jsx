import { useEffect, useState } from "react";
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "../../services/notification.service";
import { Bell, Check, User as UserIcon, MessageSquare, ArrowBigUp, Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const data = await getNotifications();
            setNotifications(data.notifications || []);
        } catch (error) {
            console.error("Failed to fetch notifications", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const handleMarkAllRead = async () => {
        try {
            await markAllNotificationsAsRead();
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
            toast.success("All caught up!");
        } catch (error) {
            toast.error("Failed to mark as read");
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case "vote": return <ArrowBigUp size={18} className="text-orange-500" />;
            case "comment": return <MessageSquare size={18} className="text-cyan-500" />;
            case "save": return <LinkIcon size={18} className="text-violet-500" />;
            default: return <Bell size={18} className="text-zinc-500" />;
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-[24px] bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                        <Bell size={28} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight text-white">Notifications</h1>
                        <p className="text-zinc-500">Stay updated with your latest interactions</p>
                    </div>
                </div>
                {notifications.some(n => !n.isRead) && (
                    <button 
                        onClick={handleMarkAllRead}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-bold text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
                    >
                        <Check size={16} /> Mark all read
                    </button>
                )}
            </div>

            {loading ? (
                <div className="space-y-4">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-24 rounded-3xl bg-zinc-900 animate-pulse border border-zinc-800" />
                    ))}
                </div>
            ) : notifications.length > 0 ? (
                <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[40px] overflow-hidden">
                    {notifications.map((n) => (
                        <div 
                            key={n._id}
                            className={`p-6 border-b border-zinc-800/50 flex items-center justify-between group transition-all ${!n.isRead ? "bg-cyan-500/5" : ""}`}
                        >
                            <div className="flex items-center gap-5">
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-2xl bg-zinc-800 overflow-hidden border border-zinc-700/50">
                                        {n.sender?.avatar ? (
                                            <img src={n.sender.avatar} alt="avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                                <UserIcon size={24} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-zinc-900 border-2 border-zinc-950 flex items-center justify-center shadow-lg">
                                        {getIcon(n.type)}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-zinc-200 font-medium">
                                        <span className="text-white font-black hover:text-cyan-400 cursor-pointer">{n.sender?.username}</span>
                                        {" "}{n.message}
                                    </p>
                                    <span className="text-xs text-zinc-500 mt-1 block">
                                        {new Date(n.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                            
                            {n.post && (
                                <Link 
                                    to={`/post/${n.post._id}`}
                                    className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-bold text-zinc-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-zinc-700 hover:text-white"
                                >
                                    View Post
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-zinc-900/30 rounded-[40px] border border-dashed border-zinc-800">
                    <p className="text-zinc-500">You're all caught up! No notifications yet.</p>
                </div>
            )}
        </div>
    );
};

export default NotificationsPage;
