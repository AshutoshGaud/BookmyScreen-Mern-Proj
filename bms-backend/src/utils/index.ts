import { Types } from "mongoose";
import { IMovie } from "../modules/movie/movie.interface";
import { IShow } from "../show/show.interface";
import { ITheater } from "../modules/theater/theater.interface";
import { customAlphabet } from "nanoid";


type GroupedShow = {
  movie: Types.ObjectId | IMovie;
  theater: {
    theaterDetails: Types.ObjectId | ITheater;
    shows: Array<{
      _id: string;
      date: string;
      startTime: string;
      format: string;
      audioType: string;
    }>;
  };
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const generateSeatLayout = () => {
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

export const groupShowsByTheatreAndMovie = (
  shows: IShow[]
): GroupedShow[] => {
  const grouped: Record<string, GroupedShow> = {};

  shows.forEach((show) => {
    const movieId =
      typeof show.movie === "object" ? show.movie._id : show.movie;

    const theaterId =
      typeof show.theater === "object" ? show.theater._id : show.theater;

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

const nanoid = customAlphabet("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 10);
export const generateUniqueId = (): string => {
  return `BMS-${nanoid()}`;
};
