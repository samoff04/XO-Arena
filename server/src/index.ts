import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import { createRoom, joinRoom, getRoom, updateRoom, generateCode } from "./roomManager";
import { checkWinner, checkDraw } from "./gameLogic";
import { ChatMessage, RoomPlayer } from "./types";

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());
app.get("/health", (_, res) => res.json({ ok: true }));

io.on("connection", (socket) => {
  console.log("connected:", socket.id);

  socket.on("create_room", ({ username, avatar }: { username: string; avatar: string }) => {
    const code = generateCode();
    const player: RoomPlayer = { id: socket.id, username, avatar, symbol: "X" };
    const room = createRoom(code, player);
    socket.join(code);
    socket.emit("room_created", { code, room });
  });

  socket.on("join_room", ({ code, username, avatar }: { code: string; username: string; avatar: string }) => {
    const existing = getRoom(code);
    if (!existing) { socket.emit("error", { message: "Room not found" }); return; }
    const player: RoomPlayer = { id: socket.id, username, avatar, symbol: existing.players.length === 0 ? "X" : "O" };
    const room = joinRoom(code, player);
    if (!room) { socket.emit("error", { message: "Could not join" }); return; }
    socket.join(code);
    io.to(code).emit("room_updated", { room });
    if (room.status === "playing") io.to(code).emit("game_started", { room });
  });

  socket.on("make_move", ({ code, index }: { code: string; index: number }) => {
    const room = getRoom(code);
    if (!room || room.status !== "playing") return;
    const player = room.players.find((p) => p.id === socket.id);
    if (!player || player.symbol !== room.currentPlayer) return;
    if (room.board[index]) return;

    const board = [...room.board];
    board[index] = room.currentPlayer;
    const { winner, cells } = checkWinner(board);
    const isDraw = !winner && checkDraw(board);

    const updated = updateRoom(code, {
      board,
      currentPlayer: room.currentPlayer === "X" ? "O" : "X",
      winner, winningCells: cells,
      status: winner ? "won" : isDraw ? "draw" : "playing",
      scores: winner
        ? { ...room.scores, [winner]: room.scores[winner as "X" | "O"] + 1 }
        : isDraw
        ? { ...room.scores, draws: room.scores.draws + 1 }
        : room.scores,
    });

    io.to(code).emit("move_made", { room: updated });
    if (winner || isDraw) io.to(code).emit("game_over", { room: updated });
  });

  socket.on("request_rematch", ({ code }: { code: string }) => {
    updateRoom(code, { board: Array(9).fill(null), currentPlayer: "X", winner: null, winningCells: [], status: "playing" });
    io.to(code).emit("rematch_started", { room: getRoom(code) });
  });

  socket.on("send_message", ({ code, text, username }: { code: string; text: string; username: string }) => {
    const room = getRoom(code);
    if (!room) return;
    const message: ChatMessage = { id: Math.random().toString(36).substring(2), userId: socket.id, username, text: text.trim().substring(0, 200), timestamp: Date.now() };
    room.messages.push(message);
    io.to(code).emit("new_message", { message });
  });

  socket.on("disconnect", () => console.log("disconnected:", socket.id));
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => console.log(`Server on :${PORT}`));