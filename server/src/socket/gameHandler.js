const rooms = require("../rooms/roomStore");
const generateRoomCode = require("../utils/generateRoomCode");
const checkWinner = require("../utils/checkWinner");
const Match = require("../models/Match");

function gameHandler(io) {
  return (socket) => {
    console.log(`User connected: ${socket.id}`);
    console.log(socket.user);
    socket.on("createRoom", ({ playerName } = {}) => {
       console.log("createRoom event received");
      const roomId = generateRoomCode();

      rooms[roomId] = {
        players: [
  {
    userId: socket.user.userId,
    socketId: socket.id,
    name: playerName,
    symbol: "X",
  },
],
        board: ["", "", "", "", "", "", "", "", ""],
        currentTurn: "X",
        winner: null,
      };

      socket.join(roomId);

      socket.emit("roomCreated", {
        roomId,
        room: rooms[roomId],
      });

      console.log(`Room created: ${roomId}`);
    });

    socket.on("joinRoom", ({ roomId, playerName } = {}) => {
       console.log("joinRoom event received:", roomId);
      const room = rooms[roomId];

     if (!room) {
  console.log(`Room ${roomId} not found`);
  return socket.emit("error", {
    message: "Room not found",
  });
}

      if (room.players.length >= 2) {
        return socket.emit("error", {
          message: "Room is full",
        });
      }
      const alreadyJoined = room.players.some(
  (player) => player.socketId === socket.id
);

if (alreadyJoined) {
  return;
}
    room.players.push({
  userId: socket.user.userId,
  socketId: socket.id,
  name: playerName,
  symbol: "O",
});

      socket.join(roomId);

      io.to(roomId).emit("gameStarted", {
        roomId,
        room,
      });

      console.log(`Player ${socket.id} joined room ${roomId}`);
    });

  socket.on("makeMove", ({ roomId, position }) => {
  const room = rooms[roomId];

  if (!room) {
    return socket.emit("error", {
      message: "Room not found",
    });
  }

  if (room.winner) {
    return socket.emit("error", {
      message: "Game already finished",
    });
  }

  const player = room.players.find(
    (p) => p.socketId === socket.id
  );

  if (!player) {
    return;
  }

  if (player.symbol !== room.currentTurn) {
    return;
  }

  if (position < 0 || position > 8) {
    return;
  }

  if (room.board[position] !== "") {
    return;
  }

  room.board[position] = player.symbol;

  const winner = checkWinner(room.board);

 if (winner) {
  room.winner = winner;

  saveMatch(roomId, room);
} else if (!room.board.includes("")) {
  room.winner = "DRAW";

  saveMatch(roomId, room);
} else {
  room.currentTurn =
    room.currentTurn === "X" ? "O" : "X";
}

  io.to(roomId).emit("boardUpdated", room);
});
  socket.on("disconnect", () => {
  console.log(`User disconnected: ${socket.id}`);

  for (const roomId in rooms) {
    const room = rooms[roomId];

    const initialLength = room.players.length;

    room.players = room.players.filter(
      (player) => player.socketId !== socket.id
    );

    if (room.players.length < initialLength) {
      io.to(roomId).emit("playerDisconnected", {
        message: "A player left the game",
      });
    }

    if (room.players.length === 0) {
  setTimeout(() => {
    if (
      rooms[roomId] &&
      rooms[roomId].players.length === 0
    ) {
      delete rooms[roomId];
      console.log(`Room ${roomId} deleted`);
    }
  }, 30000); // 30 seconds
}
  }
});
socket.on("restartGame", ({ roomId }) => {
  const room = rooms[roomId];

  if (!room) {
    return socket.emit("error", {
      message: "Room not found",
    });
  }

  room.board = ["", "", "", "", "", "", "", "", ""];
  room.currentTurn = "X";
  room.winner = null;

  io.to(roomId).emit("boardUpdated", room);

  console.log(`Game restarted in room ${roomId}`);
});
  };
}
async function saveMatch(roomId, room) {
  try {
    await Match.create({
      roomId,
      players: room.players.map((player) => ({
        userId: player.userId || null,
        name: player.name,
        symbol: player.symbol,
      })),
      winner: room.winner,
      board: room.board,
    });

    console.log("Match saved to MongoDB");
  } catch (error) {
    console.error(error);
  }
}
module.exports = gameHandler;