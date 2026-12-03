"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(config_1.config.databaseReplicaSet);
        console.log("Connected to database");
    }
    catch (error) {
        console.log("Failed to connect to database", error);
        process.exit(1);
    }
};
exports.default = connectDB;
