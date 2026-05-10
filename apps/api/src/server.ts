import "dotenv/config";
import http from "http";
import { Server as IOServer } from "socket.io";
import { app } from "./app";
import { registerSockets } from "./realtime";

const PORT = Number(process.env.PORT ?? 4000);

const server = http.createServer(app);
const io = new IOServer(server, {
  cors: { origin: process.env.CORS_ORIGIN?.split(",") ?? "*" },
});
registerSockets(io);

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`🟢 Kurd Zone API listening on http://localhost:${PORT}`);
});
