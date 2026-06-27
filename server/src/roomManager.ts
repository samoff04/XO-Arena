import { Room, RoomPlayer } from "./types";

const rooms = new Map<string, Room>();

export function generateCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function createRoom(code: string, player: RoomPlayer): Room {
  const room: Room = {
    code, players: [player], board: Array(9).fill(null),
    currentPlayer: "X", winner: null, winningCells: [],
    status: "waiting", scores: { X: 0, O: 0, draws: 0 },
    spectators: [], messages: [],
  };
  rooms.set(code, room);
  return room;
}

export function joinRoom(code: string, player: RoomPlayer): Room | null {
  const room = rooms.get(code);
  if (!room) return null;
  if (room.players.length >= 2) { room.spectators.push(player.id); return room; }
  player.symbol = "O";
  room.players.push(player);
  room.status = "playing";
  return room;
}

export function getRoom(code: string): Room | null {
  return rooms.get(code) || null;
}

export function updateRoom(code: string, update: Partial<Room>): Room | null {
  const room = rooms.get(code);
  if (!room) return null;
  Object.assign(room, update);
  return room;
}