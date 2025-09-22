import socket from "socket.io-client";

let socketInstance = null;

export const initializeSocket = (projectId) => {
    console.log("Sending Project ID:", projectId);
    socketInstance = socket(import.meta.env.VITE_API_BASE_URL, {
        auth: {
            token: localStorage.getItem("token")
        },
        query: {
            projectId
        }
    });
    return socketInstance;
}

export const receiveMessage = (eventName, cb) => {
    socketInstance.on(eventName, cb);
}

export const sendMessage = (eventName, cb) => {
  socketInstance.emit(eventName, cb);
};