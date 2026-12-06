"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dayjs_1 = __importDefault(require("dayjs"));
const movie_model_1 = require("../../modules/movie/movie.model");
const theater_model_1 = require("../../modules/theater/theater.model");
const show_model_1 = require("../../show/show.model");
const config_1 = require("../../config/config");
const utils_1 = require("../../utils");
const formats = ["2D", "3D", "IMAX", "PVR PXL"];
const allSlots = ["09:00 AM", "07:30 PM"];
const generatePriceMap = () => new Map([
    ["PREMIUM", 510],
    ["EXECUTIVE", 290],
    ["NORMAL", 190],
]);
const BATCH_SIZE = 100;
const seedShow = async () => {
    const movies = await movie_model_1.MovieModel.find({});
    const theatres = await theater_model_1.TheaterModel.find({}).limit(20);
    if (!movies.length)
        throw new Error("No movies found");
    if (!theatres.length)
        throw new Error("No theatres found");
    const today = (0, dayjs_1.default)().startOf("day");
    let operations = [];
    let totalInserted = 0;
    let totalProcessed = 0;
    const saveBatch = async () => {
        if (!operations.length)
            return;
        const result = await show_model_1.ShowModel.bulkWrite(operations, { ordered: false });
        totalInserted += result.upsertedCount || 0;
        totalProcessed += operations.length;
        console.log(`Processed: ${totalProcessed} | Newly inserted: ${totalInserted}`);
        operations = [];
    };
    for (const movie of movies) {
        for (const theatre of theatres) {
            for (let d = 0; d < 120; d++) {
                const formattedDate = today
                    .add(d, "day")
                    .format("DD-MM-YYYY");
                for (const slot of allSlots) {
                    operations.push({
                        updateOne: {
                            filter: {
                                movie: movie._id,
                                theater: theatre._id,
                                date: formattedDate,
                                startTime: slot,
                            },
                            update: {
                                $setOnInsert: {
                                    movie: movie._id,
                                    theater: theatre._id,
                                    location: theatre.state,
                                    format: formats[d % formats.length],
                                    audioType: "Dolby 7.1",
                                    startTime: slot,
                                    date: formattedDate,
                                    priceMap: generatePriceMap(),
                                    seatLayout: (0, utils_1.generateSeatLayout)(),
                                },
                            },
                            upsert: true,
                        },
                    });
                    if (operations.length >= BATCH_SIZE) {
                        await saveBatch();
                    }
                }
            }
        }
        console.log(`Completed movie: ${movie.title}`);
    }
    await saveBatch();
    console.log("✅ Shows seeding completed!");
    console.log(`Total processed: ${totalProcessed}`);
    console.log(`New shows inserted: ${totalInserted}`);
};
const start = async () => {
    try {
        await mongoose_1.default.connect(config_1.config.databaseReplicaSet);
        console.log("✅ DB Connected");
        await seedShow();
    }
    catch (error) {
        console.error("❌ Seeding failed:", error);
        process.exitCode = 1;
    }
    finally {
        await mongoose_1.default.disconnect();
        console.log("🔌 DB disconnected");
    }
};
start();
