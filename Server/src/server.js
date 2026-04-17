const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const chatSocket = require("./sockets/chatSocket");

const app = express();
const port = 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

chatSocket(io);

server.listen(5000, () => {
  console.log("Server started on 5000");
});