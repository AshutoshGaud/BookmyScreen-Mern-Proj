"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const zod_1 = require("zod");
const globalErrorHandler = (err, req, res, next) => {
    console.log("GLOBAL ERROR:", err);
    let statusCode = err.status || err.statusCode || 500;
    let message = err.message || "Something went wrong!";
    let error = [];
    // Zod Error
    if (err instanceof zod_1.ZodError) {
        statusCode = 400;
        message = "Validation Error";
        error = err.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
        }));
    }
    res.status(statusCode).json({
        success: false,
        message,
        error,
        stack: err.stack,
    });
};
exports.globalErrorHandler = globalErrorHandler;
