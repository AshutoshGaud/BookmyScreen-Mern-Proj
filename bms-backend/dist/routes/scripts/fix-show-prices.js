"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const show_model_1 = require("../../show/show.model");
const config_1 = require("../../config/config");
const fixShowSeatPrices = async () => {
    const result = await show_model_1.ShowModel.collection.updateMany({}, [
        {
            $set: {
                seatLayout: {
                    $map: {
                        input: { $ifNull: ["$seatLayout", []] },
                        as: "seat",
                        in: {
                            $mergeObjects: [
                                "$$seat",
                                {
                                    type: {
                                        $switch: {
                                            branches: [
                                                {
                                                    case: { $in: ["$$seat.row", ["A", "B"]] },
                                                    then: "NORMAL",
                                                },
                                                {
                                                    case: { $in: ["$$seat.row", ["C", "D", "E"]] },
                                                    then: "EXECUTIVE",
                                                },
                                                {
                                                    case: { $in: ["$$seat.row", ["F", "G"]] },
                                                    then: "PREMIUM",
                                                },
                                            ],
                                            default: "$$seat.type",
                                        },
                                    },
                                    price: {
                                        $switch: {
                                            branches: [
                                                {
                                                    case: { $in: ["$$seat.row", ["A", "B"]] },
                                                    then: 190,
                                                },
                                                {
                                                    case: { $in: ["$$seat.row", ["C", "D", "E"]] },
                                                    then: 290,
                                                },
                                                {
                                                    case: { $in: ["$$seat.row", ["F", "G"]] },
                                                    then: 510,
                                                },
                                            ],
                                            default: "$$seat.price",
                                        },
                                    },
                                },
                            ],
                        },
                    },
                },
                priceMap: {
                    $mergeObjects: [
                        { $ifNull: ["$priceMap", {}] },
                        {
                            NORMAL: 190,
                            EXECUTIVE: 290,
                            PREMIUM: 510,
                        },
                    ],
                },
            },
        },
    ]);
    console.log("Matched shows:", result.matchedCount);
    console.log("Updated shows:", result.modifiedCount);
    console.log("✅ Seat prices updated successfully!");
};
const start = async () => {
    try {
        await mongoose_1.default.connect(config_1.config.databaseReplicaSet);
        console.log("✅ Database connected");
        await fixShowSeatPrices();
    }
    catch (error) {
        console.error("❌ Migration failed:", error);
        process.exitCode = 1;
    }
    finally {
        await mongoose_1.default.disconnect();
        console.log("🔌 Database disconnected");
    }
};
start();
