
import mongoose from "mongoose";
import dayjs from "dayjs";

import { MovieModel } from "../../modules/movie/movie.model";
import { TheaterModel } from "../../modules/theater/theater.model";
import { ShowModel } from "../../show/show.model";
import { config } from "../../config/config";
import { generateSeatLayout } from "../../utils";

const formats = ["2D", "3D", "IMAX", "PVR PXL"];

const allSlots = ["09:00 AM", "07:30 PM"];

const generatePriceMap = () =>
  new Map([
    ["PREMIUM", 510],
    ["EXECUTIVE", 290],
    ["NORMAL", 190],
  ]);

const BATCH_SIZE = 100;

const seedShow = async () => {
  const movies = await MovieModel.find({});
  const theatres = await TheaterModel.find({}).limit(20);

  if (!movies.length) throw new Error("No movies found");
  if (!theatres.length) throw new Error("No theatres found");

  const today = dayjs().startOf("day");
  let operations: any[] = [];
  let totalInserted = 0;
  let totalProcessed = 0;

  const saveBatch = async () => {
    if (!operations.length) return;

    const result = await ShowModel.bulkWrite(
      operations,
      { ordered: false }
    );

    totalInserted += result.upsertedCount || 0;
    totalProcessed += operations.length;

    console.log(
      `Processed: ${totalProcessed} | Newly inserted: ${totalInserted}`
    );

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
                  seatLayout: generateSeatLayout(),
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
    await mongoose.connect(config.databaseReplicaSet as string);
    console.log("✅ DB Connected");

    await seedShow();
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("🔌 DB disconnected");
  }
};

start();
