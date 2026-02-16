const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const app = express();
const server = http.createServer(app);
const chatRouter=require('./chat/chat.router')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// app.use(express.static("frontend"));

const io = new Server(server);

require("./socket/socket")(io);

app.get('/chat', (req, res) => {
  res.sendFile(path.join(__dirname, './frontend/home.html') );
});



app.use('/chatting',chatRouter)


server.listen(4000, () => {
  console.log("Server running on port 4000");
});


