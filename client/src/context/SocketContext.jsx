import { createContext, useContext, useEffect, useState } from "react";
import io from "socket.io-client";
import useAuth from "../hooks/useAuth";

const SocketContext = createContext();

export const useSocket = () => {
    return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const { user } = useAuth();
    const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

    useEffect(() => {
        if (user) {
            const newSocket = io(SOCKET_URL);
            
            // Register user on connect
            newSocket.on("connect", () => {
                newSocket.emit("register", user._id);
            });

            setSocket(newSocket);

            return () => newSocket.close();
        } else {
            if (socket) {
                socket.close();
                setSocket(null);
            }
        }
    }, [user]);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};
