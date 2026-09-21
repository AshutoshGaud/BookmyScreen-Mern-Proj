import mongoose from "mongoose";
import { IMovie } from "./movie.interface";
import { MovieModel } from "./movie.model";

// Create Movie
export const CreateMovie = async (movie: IMovie) => {
  return await MovieModel.create(movie);
};

// Get All Movies
export const getAllMovies = async () => {
  console.log("========== MONGOOSE DEBUG ==========");
  console.log("DB NAME:", mongoose.connection.name);
  console.log("HOST:", mongoose.connection.host);
  console.log("READY STATE:", mongoose.connection.readyState);

  const movies = await MovieModel.find().sort({ releaseDate: -1 });

  console.log("MOVIES FOUND:", movies.length);
  console.log(movies);
  console.log("===================================");

  return movies;
};

// Get Movie By Id
export const getMovieById = async (id: string) => {
  return await MovieModel.findById(id);
};

// Top Recommended Movies
export const getTopMovieByVotes = async (limit: number) => {
  return await MovieModel.find()
    .sort({ votes: -1 })
    .limit(limit);
};