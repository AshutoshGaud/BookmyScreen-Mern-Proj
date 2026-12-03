"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const routes_1 = __importDefault(require("./routes"));
const error_middleware_1 = require("./middlewares/error.middleware");
dotenv_1.default.config();
const app = (0, express_1.default)();
// 🔥 MUST BE FIRST (IMPORTANT FIX)
app.use((0, cors_1.default)({
    origin: [
        "http://localhost:5173",
        "https://bookmy-screen-mern-proj-glauj4l26-team-codex8.vercel.app",
    ],
    credentials: true,
}));
// 🔥 BODY + COOKIE PARSER
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
// 🔥 ROUTES
app.use("/api/v1", routes_1.default);
// Home route
app.get("/", (_, res) => {
    res.json({
        message: "Welcome to BookMyScreen API",
    });
});
// Global error handler (LAST)
app.use(error_middleware_1.globalErrorHandler);
exports.default = app;
