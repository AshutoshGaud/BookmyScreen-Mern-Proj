import { Types } from "mongoose";
import {
  generateSeatLayout,
  groupShowsByTheatreAndMovie,
} from "../utils";
import { IShow } from "./show.interface";
import { ShowModel } from "./show.model";


// Create Show
export const createShow = async (showData: IShow) => {
  const seatLayout = generateSeatLayout();

  const showToCreate = {
    ...showData,
    seatLayout,
  };

  return await ShowModel.create(showToCreate);
};

// Get Shows
export const getShowsByMovieDateLocation = async (
  movieID: string,
  location: string,
  date: string
) => {
  const query = {
    movie: new Types.ObjectId(movieID),
    location,
    date,
  };

  console.log("FINAL QUERY =>", query);

  const shows = await ShowModel.find(query)
    .populate("movie theater")
    .sort({ startTime: 1 });

  return groupShowsByTheatreAndMovie(shows);
};


// Get Show By Id
export const getShowById = async (showId: string) => {
  return await ShowModel.findById(showId).populate("movie theater");
};

// Update Single Seat Status
export const updateSeatStatus = async (
  showId: string,
  row: string,
  seatNumber: number,
  status: "AVAILABLE" | "BOOKED" | "BLOCKED"
) => {

  return await ShowModel.updateOne(
    {
      _id: new Types.ObjectId(showId),
      "seatLayout.row": row,
    },

    {
      $set: {
        "seatLayout.$.seats.$[seat].status": status,
      },
    },

    {
      arrayFilters: [
        {
          "seat.number": seatNumber,
        },
      ],
    }
  );

};