const filter = require("../utils/filter");

let queue = [];
let online = 0;

function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("User:", socket.id);

    online++;
    io.emit("online", online);

    // join
    socket.on("join", (data) => {
      socket.interest = data.interest || "random";

      let found = null;

      for (let i = 0; i < queue.length; i++) {
        if (queue[i].interest === socket.interest) {
          found = queue[i];
          queue.splice(i, 1);
          break;
        }
      }

      if (found) {
        socket.partner = found.id;
        found.partner = socket.id;

        io.to(socket.id).emit("matched");
        io.to(found.id).emit("matched");
      } else {
        queue.push(socket);
      }
    });

    // message
    socket.on("message", (msg) => {
      if (socket.partner) {
        let clean = filter(msg);

        io.to(socket.partner).emit("message", {
          text: clean,
          time: new Date()
        });
      }
    });

    // typing
    socket.on("typing", () => {
      if (socket.partner) {
        socket.to(socket.partner).emit("typing");
      }
    });

    // next
    socket.on("next", () => {
      if (socket.partner) {
        io.to(socket.partner).emit("left");
      }

      socket.partner = null;
      queue.push(socket);
    });

    // report
    socket.on("report", (data) => {
      console.log("Report:", data);
    });

    // disconnect
    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);

      online--;
      io.emit("online", online);

      queue = queue.filter((u) => u.id !== socket.id);

      if (socket.partner) {
        io.to(socket.partner).emit("left");
      }
    });
  });
}

module.exports = chatSocket;