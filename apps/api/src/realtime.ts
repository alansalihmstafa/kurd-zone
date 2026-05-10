import type { Server as IOServer } from "socket.io";

// Skeleton for chat + tracking realtime layers.
// Phase 1: implement auth handshake via JWT, room joins, message persistence.
export function registerSockets(io: IOServer) {
  const chat = io.of("/chat");
  chat.on("connection", (socket) => {
    socket.on("join", (conversationId: string) => {
      socket.join(`conv:${conversationId}`);
    });
    socket.on("message", (msg: { conversationId: string; body: string; senderId: string }) => {
      chat.to(`conv:${msg.conversationId}`).emit("message", { ...msg, createdAt: new Date().toISOString() });
    });
  });

  const tracking = io.of("/tracking");
  tracking.on("connection", (socket) => {
    socket.on("join-order", (orderId: string) => socket.join(`order:${orderId}`));
    socket.on("driver-ping", (p: { orderId: string; lat: number; lng: number }) => {
      tracking.to(`order:${p.orderId}`).emit("driver-ping", p);
    });
  });
}
