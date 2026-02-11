const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = [];

io.on("connection", (socket) => {
  socket.on("join", (nickname) => {
    users.push({ id: socket.id, nickname });
    io.emit("users", users.map(u => u.nickname));
    io.emit("message", { nickname: "system", text: `${nickname} entrou no chat`, ts: Date.now() });
  });

  socket.on("message", (data) => {
    io.emit("message", { nickname: data.nickname, text: data.text, ts: Date.now() });
  });

  socket.on("disconnect", () => {
    const user = users.find(u => u.id === socket.id);
    if (user) {
      users = users.filter(u => u.id !== socket.id);
      io.emit("users", users.map(u => u.nickname));
      io.emit("message", { nickname: "system", text: `${user.nickname} saiu do chat`, ts: Date.now() });
    }
  });
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));
