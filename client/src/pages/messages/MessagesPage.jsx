import { useEffect, useState, useRef } from "react";
import useAuth from "../../hooks/useAuth";
import { getConversations, getMessages, sendMessage, createConversation } from "../../services/message.service";
import { searchUsers } from "../../services/user.service";
import { Send, User as UserIcon, Search, MoreVertical, Paperclip, Smile, Edit, X } from "lucide-react";
import { useSocket } from "../../context/SocketContext";
import toast from "react-hot-toast";

const MessagesPage = () => {
    const { user } = useAuth();
    const [conversations, setConversations] = useState([]);
    const [activeConv, setActiveConv] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [messagesLoading, setMessagesLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [showSearch, setShowSearch] = useState(false);
    const messagesEndRef = useRef(null);
    const socket = useSocket();

    useEffect(() => {
        if (socket) {
            socket.on("newMessage", (message) => {
                if (activeConv && message.conversationId === activeConv._id) {
                    setMessages(prev => [...prev, message]);
                    setTimeout(scrollToBottom, 50);
                }
                
                // Update conversations list (move to top)
                setConversations(prev => {
                    const filtered = prev.filter(c => c._id !== message.conversationId);
                    const conv = prev.find(c => c._id === message.conversationId);
                    if (conv) {
                        return [conv, ...filtered];
                    }
                    return prev;
                });
            });

            return () => socket.off("newMessage");
        }
    }, [socket, activeConv]);

    useEffect(() => {
        const search = async () => {
            if (searchQuery.length > 1) {
                try {
                    const data = await searchUsers(searchQuery);
                    setSearchResults(data.users || []);
                } catch (error) {
                    console.error("Search failed", error);
                }
            } else {
                setSearchResults([]);
            }
        };
        const timer = setTimeout(search, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                setLoading(true);
                const data = await getConversations();
                setConversations(data.conversations || []);
            } catch (error) {
                console.error("Failed to fetch conversations", error);
            } finally {
                setLoading(false);
            }
        };
        fetchConversations();
    }, []);

    useEffect(() => {
        if (activeConv) {
            const fetchMessages = async () => {
                try {
                    setMessagesLoading(true);
                    const data = await getMessages(activeConv._id);
                    setMessages(data.messages || []);
                } catch (error) {
                    toast.error("Failed to load messages");
                } finally {
                    setMessagesLoading(false);
                    setTimeout(scrollToBottom, 100);
                }
            };
            fetchMessages();
        }
    }, [activeConv]);

    const startConversation = (otherUser) => {
        // Check if conversation already exists
        const existing = conversations.find(c => 
            c.participants.some(p => p._id === otherUser._id)
        );

        if (existing) {
            setActiveConv(existing);
        } else {
            // Create a temporary conversation object
            const tempConv = {
                _id: `temp-${Date.now()}`,
                participants: [user, otherUser],
                isTemp: true
            };
            setConversations(prev => [tempConv, ...prev]);
            setActiveConv(tempConv);
        }
        setShowSearch(false);
        setSearchQuery("");
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeConv) return;

        const messageText = newMessage;
        setNewMessage("");

        try {
            let currentConvId = activeConv._id;

            // If it's a temporary conversation, create it first
            if (activeConv.isTemp) {
                const otherUser = getOtherParticipant(activeConv.participants);
                const convData = await createConversation(otherUser._id);
                currentConvId = convData.conversation._id;
                
                // Update local conversations state: replace temp with real
                setConversations(prev => prev.map(c => 
                    c._id === activeConv._id ? { ...convData.conversation, participants: activeConv.participants } : c
                ));
                setActiveConv({ ...convData.conversation, participants: activeConv.participants });
            }

            const data = await sendMessage({
                conversationId: currentConvId,
                text: messageText
            });

            // Populate sender info for the message we just sent (for UI consistency)
            const sentMsg = {
                ...data.message,
                sender: { _id: user._id, username: user.username, avatar: user.avatar }
            };

            setMessages(prev => [...prev, sentMsg]);
            setTimeout(scrollToBottom, 50);
        } catch (error) {
            toast.error("Failed to send message");
        }
    };

    const getOtherParticipant = (participants) => {
        return participants.find(p => p._id !== user._id);
    };

    return (
        <div className="h-[calc(100vh-140px)] flex bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 rounded-[40px] overflow-hidden">
            {/* Conversations Sidebar */}
            <div className="w-full md:w-80 border-r border-zinc-800/50 flex flex-col">
                <div className="p-6 border-b border-zinc-800/50">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-black text-white">Messages</h2>
                        <button 
                            onClick={() => setShowSearch(!showSearch)}
                            className={`p-2 rounded-xl transition-all ${showSearch ? "bg-red-500/10 text-red-400" : "bg-cyan-500/10 text-cyan-400 hover:scale-110"}`}
                        >
                            {showSearch ? <X size={20} /> : <Edit size={20} />}
                        </button>
                    </div>

                    {showSearch ? (
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                            <input 
                                type="text" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search users..."
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-cyan-500/50 transition-all"
                                autoFocus
                            />
                        </div>
                    ) : (
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                            <input 
                                type="text" 
                                placeholder="Search chats..."
                                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-cyan-500/50 transition-all"
                            />
                        </div>
                    )}
                </div>
                
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {showSearch ? (
                        <div className="space-y-1">
                            {searchResults.length > 0 ? (
                                searchResults.map((u) => (
                                    <button
                                        key={u._id}
                                        onClick={() => startConversation(u)}
                                        className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-zinc-800/50 transition-all text-left"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-zinc-800 overflow-hidden shrink-0 border border-zinc-700/50">
                                            {u.avatar ? (
                                                <img src={u.avatar} alt="avatar" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                                    <UserIcon size={16} />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-sm">{u.username}</h4>
                                            <p className="text-[10px] text-zinc-500 truncate">{u.bio || "Voxera user"}</p>
                                        </div>
                                    </button>
                                ))
                            ) : searchQuery.length > 1 ? (
                                <p className="text-center py-10 text-xs text-zinc-600">No users found</p>
                            ) : (
                                <p className="text-center py-10 text-xs text-zinc-600">Type to search users...</p>
                            )}
                        </div>
                    ) : loading ? (
                        [1, 2, 3].map(i => (
                            <div key={i} className="h-16 rounded-2xl bg-zinc-800/50 animate-pulse mx-2" />
                        ))
                    ) : conversations.length > 0 ? (
                        conversations.map((conv) => {
                            const otherUser = getOtherParticipant(conv.participants);
                            return (
                                <button
                                    key={conv._id}
                                    onClick={() => setActiveConv(conv)}
                                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeConv?._id === conv._id ? "bg-cyan-500/10 border border-cyan-500/20" : "hover:bg-zinc-800/50"}`}
                                >
                                    <div className="w-12 h-12 rounded-xl bg-zinc-800 overflow-hidden shrink-0 border border-zinc-700/50">
                                        {otherUser?.avatar ? (
                                            <img src={otherUser.avatar} alt="avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                                <UserIcon size={20} />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 text-left">
                                        <h4 className="font-bold text-white text-sm">{otherUser?.username}</h4>
                                        <p className="text-xs text-zinc-500 truncate">Click to view messages</p>
                                    </div>
                                </button>
                            );
                        })
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-xs text-zinc-600">No conversations yet</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Chat Area */}
            <div className="hidden md:flex flex-1 flex-col">
                {activeConv ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-6 border-b border-zinc-800/50 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-zinc-800 overflow-hidden border border-zinc-700/50">
                                    {getOtherParticipant(activeConv.participants)?.avatar ? (
                                        <img src={getOtherParticipant(activeConv.participants).avatar} alt="avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                            <UserIcon size={18} />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-black text-white">{getOtherParticipant(activeConv.participants)?.username}</h4>
                                    <span className="text-[10px] text-cyan-500 font-black uppercase tracking-wider">Online</span>
                                </div>
                            </div>
                            <button className="p-2 hover:bg-zinc-800 rounded-xl text-zinc-500">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        {/* Messages List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-zinc-950/20">
                            {messagesLoading ? (
                                <div className="flex items-center justify-center h-full">
                                    <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                                </div>
                            ) : (
                                messages.map((msg) => (
                                    <div 
                                        key={msg._id}
                                        className={`flex ${msg.sender?._id === user._id ? "justify-end" : "justify-start"}`}
                                    >
                                        <div className={`max-w-[70%] p-4 rounded-[24px] text-sm leading-relaxed shadow-lg ${
                                            msg.sender?._id === user._id 
                                            ? "bg-gradient-to-br from-cyan-500 to-violet-600 text-white rounded-tr-none" 
                                            : "bg-zinc-800 text-zinc-200 rounded-tl-none border border-zinc-700/50"
                                        }`}>
                                            {msg.text}
                                            <div className={`text-[10px] mt-2 opacity-60 ${msg.sender?._id === user._id ? "text-right" : "text-left"}`}>
                                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-6">
                            <form onSubmit={handleSendMessage} className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-2 px-4 shadow-2xl focus-within:border-cyan-500/50 transition-all">
                                <button type="button" className="p-2 text-zinc-500 hover:text-white transition-colors">
                                    <Paperclip size={20} />
                                </button>
                                <input 
                                    type="text" 
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-transparent outline-none text-zinc-200 text-sm py-2"
                                />
                                <button type="button" className="p-2 text-zinc-500 hover:text-white transition-colors">
                                    <Smile size={20} />
                                </button>
                                <button 
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="p-3 bg-gradient-to-r from-cyan-400 to-violet-500 rounded-xl text-black hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
                                >
                                    <Send size={18} />
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
                        <div className="w-20 h-20 rounded-[32px] bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700 mb-6 shadow-2xl">
                            <Send size={40} />
                        </div>
                        <h3 className="text-xl font-black text-white mb-2">Your Messages</h3>
                        <p className="text-zinc-500 max-w-xs text-sm">Select a conversation from the sidebar to start chatting with other Voxera users.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MessagesPage;