import { Home, Bell, User, MessageCircle } from "lucide-react";

const MobileNav = () => {
    return(
        <div className="lg:hidden fixed bottom-0 left-0 w-full h-16 border-t border-zinc-800 bg-zinc-950/90 backdrop-blur-xl flex items-center justify-around z-50">
            <Home size={24}/>
            <MessageCircle size={24}/>
            <Bell size={24}/>
            <User size={24}/>
        </div>
    );
};

export default MobileNav;