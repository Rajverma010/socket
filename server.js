
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

io.on("connection", (socket) => {
    console.log("User connected");

    // Receive username and message
    socket.on("chatMessage", (data) => {

        // Send message to all connected users
        io.emit("chatMessage", {
            username: data.username,
            message: data.message
        });

    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
