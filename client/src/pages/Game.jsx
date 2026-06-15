import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import socket from "../socket/socket";
import Board from "../components/Board";

function Game() {
  const { roomId } = useParams();

  const [board, setBoard] = useState([
    "", "", "",
    "", "", "",
    "", "", ""
  ]);

  const [game, setGame] = useState(null);

  useEffect(() => {
  socket.on("gameStarted", ({ room }) => {
    setGame(room);
    setBoard(room.board);
  });

  socket.on("boardUpdated", (room) => {
    setGame(room);
    setBoard(room.board);
  });

  return () => {
    socket.off("gameStarted");
    socket.off("boardUpdated");
  };
}, []);

  const makeMove = (position) => {
    socket.emit("makeMove", {
      roomId,
      position,
    });
  };
  const restartGame = () => {
  socket.emit("restartGame", { roomId });
};
useEffect(() => {
  socket.emit("joinRoom", {
    roomId,
    playerName: JSON.parse(
      localStorage.getItem("user")
    ).name,
  });
}, [roomId]);

  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div className="bg-white p-8 rounded-2xl shadow-xl text-center space-y-6">
      <h1 className="text-4xl font-bold">
        Room: {roomId}
      </h1>

      {game && !game.winner && (
        <h2 className="text-xl font-medium">
          Current Turn: {game.currentTurn}
        </h2>
      )}
      <div className="space-y-2">
  {game?.players?.map((player) => (
  <div
    key={player.socketId}
    className={`font-medium ${
      player.symbol === game.currentTurn
        ? "text-green-600 font-bold"
        : "text-gray-500"
    }`}
  >
    {player.symbol === game.currentTurn ? "🟢 " : ""}
    {player.name} ({player.symbol})
  </div>
))}

     <button
  onClick={() =>
    navigator.clipboard.writeText(roomId)
  }
  className="text-blue-600 underline"
>
  Copy Room Code
</button>

</div>
      <Board
        board={board}
        onMove={makeMove}
      />

      {game?.winner === "DRAW" ? (
        <h2 className="text-2xl font-bold text-yellow-600">
          Game Draw!
        </h2>
      ) : game?.winner ? (
        <h2 className="text-2xl font-bold text-green-600">
  🏆 Winner: {game.winner}
</h2>
      ) : null}
    
      {game?.winner && (
        <button
          onClick={restartGame}
          className="
            bg-blue-600
            text-white
            px-6 py-3
            rounded-lg
            hover:bg-blue-700
            transition
          "
        >
          Restart Game
        </button>
      )}
    </div>
  </div>
);
}

export default Game;