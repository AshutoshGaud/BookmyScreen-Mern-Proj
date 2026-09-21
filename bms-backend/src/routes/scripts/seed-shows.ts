import mongoose from "mongoose";
import dayjs from "dayjs";

import { MovieModel } from "../../modules/movie/movie.model";
import { TheaterModel } from "../../modules/theater/theater.model";
import { ShowModel } from "../../show/show.model";
import { config } from "../../config/config";
import { generateSeatLayout } from "../../utils";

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

const generatePriceMap = () =>
  new Map([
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
  const movies = await MovieModel.find({});
  const theatres = await TheaterModel.find({});

  const today = dayjs();

  for (const movie of movies) {
    // har movie sirf kuch theatres me chalegi
    const selectedTheatres = theatres;

    for (const theatre of selectedTheatres) {
      for (let d = 0; d < 780; d++) {
        const showDate = today.add(d, "day");

        // kuch dates par show hi nahi
        if (Math.random() < 0.25) continue;

        const formattedDate =
          showDate.format("DD-MM-YYYY");

        const slots = getRandomSlots();

        for (const slot of slots) {
          await ShowModel.create({
            movie: movie._id,
            theater: theatre._id,
            location: theatre.state,
            format:
              formats[
                Math.floor(
                  Math.random() * formats.length
                )
              ],
            audioType: "Dolby 7.1",
            startTime: slot,
            date: formattedDate,
            priceMap: generatePriceMap(),
            seatLayout: generateSeatLayout(),
          });

          console.log(
            `🎬 ${movie.title} | ${theatre.name} | ${formattedDate} | ${slot}`
          );
        }
      }
    }
  }

  console.log("✅ Shows seeded successfully");
};

mongoose
  .connect(config.databaseReplicaSet as string)
  .then(async () => {
    console.log("✅ DB Connected");

    await ShowModel.deleteMany({});
    console.log("🗑 Old shows deleted");

    await seedShow();

    await mongoose.disconnect();

    console.log("🔌 DB disconnected");
  })
  .catch((err) => {
    console.log(err);
  });