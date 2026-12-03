"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSeatStatus = exports.getShowById = exports.getShowsByMovieDateLocation = exports.createShow = void 0;
const mongoose_1 = require("mongoose");
const utils_1 = require("../utils");
const show_model_1 = require("./show.model");
// Create Show
const createShow = async (showData) => {
    const seatLayout = (0, utils_1.generateSeatLayout)();
    const showToCreate = {
        ...showData,
        seatLayout,
    };
    return await show_model_1.ShowModel.create(showToCreate);
};
exports.createShow = createShow;
// Get Shows
const getShowsByMovieDateLocation = async (movieID, location, date) => {
    const query = {
        movie: new mongoose_1.Types.ObjectId(movieID),
        location,
        date,
    };
    console.log("FINAL QUERY =>", query);
    const shows = await show_model_1.ShowModel.find(query)
        .populate("movie theater")
        .sort({ startTime: 1 });
    return (0, utils_1.groupShowsByTheatreAndMovie)(shows);
};
exports.getShowsByMovieDateLocation = getShowsByMovieDateLocation;
// Get Show By Id
const getShowById = async (showId) => {
    return await show_model_1.ShowModel.findById(showId).populate("movie theater");
};
exports.getShowById = getShowById;
// Update Single Seat Status
const updateSeatStatus = async (showId, row, seatNumber, status) => {
    return await show_model_1.ShowModel.updateOne({
        _id: new mongoose_1.Types.ObjectId(showId),
        "seatLayout.row": row,
    }, {
        $set: {
            "seatLayout.$.seats.$[seat].status": status,
        },
    }, {
        arrayFilters: [
            {
                "seat.number": seatNumber,
            },
        ],
    });
};
exports.updateSeatStatus = updateSeatStatus;
