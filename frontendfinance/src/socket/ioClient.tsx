// src/socket/ioClient.ts
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function initSocket(token: string) {
  if (!socket) {
    socket = io(import.meta.env.VITE_SOCKET_URL, {
      auth: { token },
    });
  }
  return socket;
}

export function getIO(): Socket {
  if (!socket) throw new Error("Socket not initialized");
  return socket;
}
