module.exports = {
  dataReceive: (socket, io) => {

    socket.on("join-group", (group_id) => {
      socket.join(`group_${group_id}`);
    });

    socket.on("leave-group", (group_id) => {
      socket.leave(`group_${group_id}`);
    });

    socket.on("group-message", ({ sender_id, group_id, message }) => {

      const room = `group_${group_id}`;

      // Send to others only
      socket.to(room).emit("receive-message", {
        sender_id,
        group_id,
        message
      });

    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });

  }
};
