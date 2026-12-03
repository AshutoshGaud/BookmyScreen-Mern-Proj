"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const socket_io_1 = require("socket.io");
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config/config");
const db_1 = __importDefault(require("./config/db"));
require("./config/redis");
const http_1 = __importDefault(require("http"));
const sockethandler_1 = require("./socket/sockethandler");
const startServer = async () => {
    const port = config_1.config.port;
    // Connect to database
    await (0, db_1.default)();
    //Create HTTP server from Express app 
    const httpServer = http_1.default.createServer(app_1.default);
    //Create socket.io server
    const io = new socket_io_1.Server(httpServer, {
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
        (0, sockethandler_1.registerSocketHandlers)(socket, io);
    });
    httpServer.listen(port, () => {
        console.log(`Listening on port: ${port}`);
    });
};
startServer();
