const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");
dotenv.config();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    // Join chat room
    socket.on("joinRoom", (room) => {
        socket.join(room);
        console.log(`User joined room: ${room}`);
    });

    // Send and receive messages
    socket.on("chatMessage", (data) => {
        io.to(data.room).emit("chatMessage", {
            username: data.username,
            message: data.message
        });
    });

    // Disconnect
    socket.on("disconnect", () => {
        console.log("A user disconnected:", socket.id);
    });
});

app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Test route
app.get("/", (req, res) => {
    res.send("Secure Connect Server is Running!");
});

app.get("/chat", (req, res) => {
    res.sendFile(__dirname + "/chat.html");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((err) => console.log(err));

// Server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});