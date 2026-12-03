import { Server } from "socket.io";
import app from "./app";
import { config } from "./config/config";
import connectDB from "./config/db";
import "./config/redis";
import http from "http";
import { registerSocketHandlers } from "./socket/sockethandler";

const startServer = async () => {
  const port = config.port;

  // Connect to database
  await connectDB();

  //Create HTTP server from Express app 
const httpServer = http.createServer(app);

//Create socket.io server
const io = new Server(httpServer, {
  
cors: {
  origin: [
    "http://localhost:5173",
    "https://bookmy-screen-mern-proj-glauj4l26-team-codex8.vercel.app",
  ],
  methods: ["GET", "POST"],
  credentials: true,
},

});

io.on("connection", (socket) => {
  console.log("CONNECTED:", socket.id);

  socket.onAny((event, ...args) => {
    console.log("EVENT:", event);
    console.log("ARGS:", args);
  });

  registerSocketHandlers(socket, io);
});



  httpServer.listen(port, () => {
    console.log(`Listening on port: ${port}`);
  });
};

startServer();