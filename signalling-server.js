const WebSocket = require("ws");
const server = new WebSocket.Server({ port: 8080 });

server.on("connection", socket => {
  socket.on("message", msg => {
    // kelgan xabarni barcha clientlarga yuboramiz
    server.clients.forEach(client => {
      if (client !== socket && client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  });
});

console.log("Signalling server ishga tushdi: ws://localhost:8080");
