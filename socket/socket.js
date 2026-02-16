const {dataReceive}=require('./socket.router')

module.exports = (io) => { 
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);
    dataReceive(socket, io);

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
};



