import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Game from "./pages/Game";
import Leaderboard from "./pages/Leaderboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useEffect } from "react";
import socket from "./socket/socket";

function App() {
  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (token && !socket.connected) {
      socket.auth = { token };
      socket.connect();
    }
  }, []);
useEffect(() => {
  socket.on("connect", () => {
    console.log(
      "Connected:",
      socket.id
    );
  });

  socket.on("disconnect", () => {
    console.log("Disconnected");
  });

  socket.on("connect_error", (err) => {
    console.log(
      "Socket error:",
      err.message
    );
  });

  return () => {
    socket.off("connect");
    socket.off("disconnect");
    socket.off("connect_error");
  };
}, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/game/:roomId" element={<Game />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;