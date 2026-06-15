require("dotenv").config();
const connectDB = require("./config/db");

connectDB();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const rooms = require("./rooms/roomStore");
const generateRoomCode = require("./utils/generateRoomCode");
const checkWinner = require("./utils/checkWinner");
const userRoutes = require("./routes/userRoutes");
const app = express();
const authRoutes = require("./auth/authRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");
const jwt = require("jsonwebtoken");

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/leaderboard",leaderboardRoutes);
app.get("/", (req, res) => {
  res.send("Remote Game Server is running");
});

const server = http.createServer(app);



const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const gameHandler = require("./socket/gameHandler");
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    console.log("Received token:", token);

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("Authenticated user:", decoded);

    socket.user = decoded;

    next();
  } catch (error) {
    console.log("Socket auth failed");

    next(new Error("Authentication error"));
  }
});
io.on("connection", gameHandler(io));

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});