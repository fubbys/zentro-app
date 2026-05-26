const express = require("express");
const app = express();
const server = require("http").createServer(app);
const io = require("socket.io")(server);
const path = require("path");

console.log("🔥 SERVER STARTED");

// 🔥 EN GARANTİ STATİC SERVE
app.use(express.static(__dirname + "/public"));

// 🔥 ROOT ROUTE (fallback)
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

io.on("connection", (socket) => {
  console.log("Bir kullanıcı bağlandı");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Server çalışıyor:", PORT);
});