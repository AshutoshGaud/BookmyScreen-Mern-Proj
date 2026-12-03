"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTopMovieByVotes = exports.getMovieById = exports.getAllMovies = exports.CreateMovie = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const movie_model_1 = require("./movie.model");
// Create Movie
const CreateMovie = async (movie) => {
    return await movie_model_1.MovieModel.create(movie);
};
exports.CreateMovie = CreateMovie;
// Get All Movies
const getAllMovies = async () => {
    console.log("========== MONGOOSE DEBUG ==========");
    console.log("DB NAME:", mongoose_1.default.connection.name);
    console.log("HOST:", mongoose_1.default.connection.host);
    console.log("READY STATE:", mongoose_1.default.connection.readyState);
    const movies = await movie_model_1.MovieModel.find().sort({ releaseDate: -1 });
    console.log("MOVIES FOUND:", movies.length);
    console.log(movies);
    console.log("===================================");
    return movies;
};
exports.getAllMovies = getAllMovies;
// Get Movie By Id
const getMovieById = async (id) => {
    return await movie_model_1.MovieModel.findById(id);
};
exports.getMovieById = getMovieById;
// Top Recommended Movies
const getTopMovieByVotes = async (limit) => {
    return await movie_model_1.MovieModel.find()
        .sort({ votes: -1 })
        .limit(limit);
};
exports.getTopMovieByVotes = getTopMovieByVotes;
