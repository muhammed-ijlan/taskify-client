import { io, Socket } from "socket.io-client";

const URL = import.meta.env.VITE_APP_API_URI;
let socket: Socket;

export const getSocket = () => {
    if (!socket) {
        socket = io(URL, {
            withCredentials: true,
            transports: ["websocket"],
        });
    }
    return socket;
};
