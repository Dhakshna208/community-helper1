const setupSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("join_room", (exchangeId) => {
      if (exchangeId) {
        socket.join(exchangeId);
      }
    });

    socket.on("send_message", (payload) => {
      if (payload?.exchangeId) {
        io.to(payload.exchangeId).emit("receive_message", payload);
      }
    });

    socket.on("new_request", (payload) => {
      io.emit("new_request", payload);
    });

    socket.on("helper_accepted", (payload) => {
      io.emit("request_accepted", payload);
    });

    socket.on("exchange_status_update", (payload) => {
      io.emit(payload?.event || "exchange_update", payload);
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
};

module.exports = setupSocket;
