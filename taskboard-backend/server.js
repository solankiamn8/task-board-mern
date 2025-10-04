const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config(); // loads env variables

const app = express();
const port = process.env.PORT || 3000;

connectDB(); // connect to MongoDB

// Middleware
app.use(express.json());

// --------------------
// Routes
// --------------------
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/boards", require("./routes/boardRoutes")); // <-- add this
app.use("/api/tasks", require("./routes/taskRoutes"));   // <-- add this

// Test Route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// --------------------
// Socket.IO Setup
// --------------------
const server = http.createServer(app); // create HTTP server from Express app
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins for development (adjust in production)
    methods: ["GET", "POST", "PATCH", "DELETE"],
  },
});

// Make io accessible in routes/controllers
app.set("io", io);

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join board room
  socket.on("joinBoard", (boardId) => {
    socket.join(boardId);
    console.log(`Socket ${socket.id} joined board ${boardId}`);
  });

  // Optional: leave board room on disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// --------------------
// Start Server
// --------------------
server.listen(port, () => {
  console.log(`Server started on port: ${port}`);
});
