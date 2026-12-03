"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateUniqueId = exports.groupShowsByTheatreAndMovie = exports.generateSeatLayout = exports.isValidEmail = void 0;
const nanoid_1 = require("nanoid");
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
exports.isValidEmail = isValidEmail;
const generateSeatLayout = () => {
    return [
        {
            row: "G",
            type: "PREMIUM",
            price: 510,
            seats: Array.from({ length: 12 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
        {
            row: "F",
            type: "PREMIUM",
            price: 510,
            seats: Array.from({ length: 12 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
        {
            row: "E",
            type: "EXECUTIVE",
            price: 290,
            seats: Array.from({ length: 14 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
        {
            row: "D",
            type: "EXECUTIVE",
            price: 290,
            seats: Array.from({ length: 14 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
        {
            row: "C",
            type: "EXECUTIVE",
            price: 290,
            seats: Array.from({ length: 14 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
        {
            row: "B",
            type: "NORMAL",
            price: 190,
            seats: Array.from({ length: 16 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
        {
            row: "A",
            type: "NORMAL",
            price: 190,
            seats: Array.from({ length: 16 }, (_, i) => ({
                number: i + 1,
                status: "AVAILABLE",
            })),
        },
    ];
};
exports.generateSeatLayout = generateSeatLayout;
const groupShowsByTheatreAndMovie = (shows) => {
    const grouped = {};
    shows.forEach((show) => {
        const movieId = typeof show.movie === "object" ? show.movie._id : show.movie;
        const theaterId = typeof show.theater === "object" ? show.theater._id : show.theater;
        const key = `${movieId}_${theaterId}`;
        if (!grouped[key]) {
            grouped[key] = {
                movie: show.movie,
                theater: {
                    theaterDetails: show.theater,
                    shows: [],
                },
            };
        }
        grouped[key].theater.shows.push({
            _id: show._id?.toString() ?? "",
            date: show.date ?? "",
            startTime: show.startTime ?? "",
            format: show.format ?? "",
            audioType: show.audioType ?? "",
        });
    });
    return Object.values(grouped);
};
exports.groupShowsByTheatreAndMovie = groupShowsByTheatreAndMovie;
const nanoid = (0, nanoid_1.customAlphabet)("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 10);
const generateUniqueId = () => {
    return `BMS-${nanoid()}`;
};
exports.generateUniqueId = generateUniqueId;
