import { useNavigate } from "react-router-dom";
import socket from "../socket/socket";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function Home() {
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

const createRoom = () => {
  if (!playerName.trim()) {
    return alert("Enter your name");
  }

  socket.emit("createRoom", {
    playerName,
  });
};

const joinRoom = () => {
  if (!playerName.trim()) {
    return alert("Enter your name");
  }

  socket.emit("joinRoom", {
    roomId,
    playerName,
  });
};

const [playerName, setPlayerName] = useState("");
  
useEffect(() => {
  const handleRoomCreated = ({ roomId }) => {
    navigate(`/game/${roomId}`);
  };

  const handleGameStarted = ({ roomId }) => {
    navigate(`/game/${roomId}`);
  };

  socket.on("roomCreated", handleRoomCreated);
  socket.on("gameStarted", handleGameStarted);

  return () => {
    socket.off("roomCreated", handleRoomCreated);
    socket.off("gameStarted", handleGameStarted);
  };
}, [navigate]);


  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
    <div className="bg-white p-8 rounded-2xl shadow-xl w-96 space-y-6">
      <h1 className="text-3xl font-bold text-center">
        Remote Game Server 🎮
      </h1>
       <input
  value={playerName}
  onChange={(e) => setPlayerName(e.target.value)}
  placeholder="Enter your name"
  className="
    w-full
    border
    p-3
    rounded-lg
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
  "
/>
      <button
        onClick={createRoom}
        className="
          w-full
          bg-blue-600
          text-white
          py-3
          rounded-lg
          hover:bg-blue-700
          transition
        "
      >
        Create Room
      </button>

      <input
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
        placeholder="Enter Room Code"
        className="
          w-full
          border
          p-3
          rounded-lg
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      />

      <button
        onClick={joinRoom}
        className="
          w-full
          bg-green-600
          text-white
          py-3
          rounded-lg
          hover:bg-green-700
          transition
        "
      >
        Join Room
      </button>
      <Link
  to="/leaderboard"
  className="block mt-4 text-center bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600"
>
  🏆 View Leaderboard
</Link>
    </div>
  </div>
);
}

export default Home;