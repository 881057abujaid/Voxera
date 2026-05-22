import { useEffect, useState } from "react";
import { Bell, Check, Trash2, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "../../services/notification.service";
import { useSocket } from "../../context/SocketContext";
import { Link } from "react-router-dom";

const NotificationDropdown = () => {
    const [notifications, setNotifications] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);

    const fetchNotifications = async () => {
        try {
            const data = await getNotifications();
            const fetchedNotifications = data.notifications || [];
            setNotifications(fetchedNotifications);
            setUnreadCount(fetchedNotifications.filter(n => !n.isRead).length);
        } catch (error) {
            console.error("Failed to fetch notifications", error);
        }
    };

    const socket = useSocket();

    useEffect(() => {
        fetchNotifications();
    }, []);

    useEffect(() => {
        if (socket) {
            socket.on("newNotification", (notification) => {
                setNotifications(prev => [notification, ...prev]);
                setUnreadCount(prev => prev + 1);
            });

            return () => socket.off("newNotification");
        }
    }, [socket]);

    const handleMarkRead = async (id) => {
        try {
            await markNotificationAsRead(id);
            setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            console.error("Failed to mark as read", error);
        }
    };

    const handleMarkAllRead = async () => {
        try {
            await markAllNotificationsAsRead();
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
            setUnreadCount(0);
        } catch (error) {
            console.error("Failed to mark all as read", error);
        }
    };

    return (
        <div className="relative">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all hover:scale-105 active:scale-95"
            >
                <Bell size={22} />
                {unreadCount > 0 && (
                    <span className="absolute top-2.5 right-2.5 w-4 h-4 bg-cyan-500 rounded-full border-2 border-zinc-950 flex items-center justify-center text-[10px] font-black text-black">
                        {unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="absolute right-0 mt-3 w-[360px] bg-zinc-900 border border-zinc-800 rounded-[32px] shadow-2xl overflow-hidden z-20 backdrop-blur-xl"
                        >
                            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                                <h3 className="font-black text-white">Notifications</h3>
                                <button 
                                    onClick={handleMarkAllRead}
                                    className="text-[10px] uppercase font-black tracking-widest text-zinc-500 hover:text-cyan-400 transition-colors"
                                >
                                    Mark all read
                                </button>
                            </div>

                            <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
                                {notifications.length > 0 ? (
                                    notifications.map((n) => (
                                        <div 
                                            key={n._id}
                                            onClick={() => !n.isRead && handleMarkRead(n._id)}
                                            className={`p-5 border-b border-zinc-800/50 flex gap-4 transition-all cursor-pointer ${n.isRead ? "opacity-60" : "bg-cyan-500/5 border-l-2 border-l-cyan-500"}`}
                                        >
                                            <div className="w-10 h-10 rounded-xl bg-zinc-800 shrink-0 overflow-hidden flex items-center justify-center">
                                                {n.sender?.avatar ? (
                                                    <img src={n.sender.avatar} alt="avatar" className="w-full h-full object-cover" />
                                                ) : (
                                                    <UserIcon size={18} className="text-zinc-600" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm text-zinc-200 leading-snug mb-1">
                                                    <span className="font-bold text-white">{n.sender?.username}</span> {n.message}
                                                </p>
                                                <span className="text-[10px] text-zinc-500">
                                                    {new Date(n.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                            {!n.isRead && (
                                                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 shrink-0" />
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-10 text-center">
                                        <p className="text-zinc-500 text-sm">No notifications yet.</p>
                                    </div>
                                )}
                            </div>

                            <Link 
                                to="/notifications"
                                onClick={() => setIsOpen(false)}
                                className="block w-full p-4 text-center text-xs font-bold text-zinc-400 hover:bg-zinc-800 transition-all border-t border-zinc-800"
                            >
                                View All Notifications
                            </Link>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationDropdown;
