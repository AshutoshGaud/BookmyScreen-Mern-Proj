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
const allSlots = [
    "09:00 AM",
    "10:30 AM",
    "12:30 PM",
    "02:00 PM",
    "04:00 PM",
    "05:30 PM",
    "07:30 PM",
    "09:00 PM",
    "10:30 PM",
];
const generatePriceMap = () => new Map([
    ["PREMIUM", 510],
    ["EXECUTIVE", 290],
    ["NORMAL", 270],
]);
const getRandomSlots = () => {
    return [...allSlots]
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.floor(Math.random() * 3) + 2); // 2-4 shows
};
const seedShow = async () => {
    const movies = await movie_model_1.MovieModel.find({});
    const theatres = await theater_model_1.TheaterModel.find({});
    const today = (0, dayjs_1.default)();
    for (const movie of movies) {
        // har movie sirf kuch theatres me chalegi
        const selectedTheatres = theatres;
        for (const theatre of selectedTheatres) {
            for (let d = 0; d < 780; d++) {
                const showDate = today.add(d, "day");
                // kuch dates par show hi nahi
                if (Math.random() < 0.25)
                    continue;
                const formattedDate = showDate.format("DD-MM-YYYY");
                const slots = getRandomSlots();
                for (const slot of slots) {
                    await show_model_1.ShowModel.create({
                        movie: movie._id,
                        theater: theatre._id,
                        location: theatre.state,
                        format: formats[Math.floor(Math.random() * formats.length)],
                        audioType: "Dolby 7.1",
                        startTime: slot,
                        date: formattedDate,
                        priceMap: generatePriceMap(),
                        seatLayout: (0, utils_1.generateSeatLayout)(),
                    });
                    console.log(`🎬 ${movie.title} | ${theatre.name} | ${formattedDate} | ${slot}`);
                }
            }
        }
    }
    console.log("✅ Shows seeded successfully");
};
mongoose_1.default
    .connect(config_1.config.databaseReplicaSet)
    .then(async () => {
    console.log("✅ DB Connected");
    await show_model_1.ShowModel.deleteMany({});
    console.log("🗑 Old shows deleted");
    await seedShow();
    await mongoose_1.default.disconnect();
    console.log("🔌 DB disconnected");
})
    .catch((err) => {
    console.log(err);
});
