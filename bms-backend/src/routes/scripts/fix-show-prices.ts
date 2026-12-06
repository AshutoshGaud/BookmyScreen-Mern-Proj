import mongoose from "mongoose";
import { ShowModel } from "../../show/show.model";
import { config } from "../../config/config";

const fixShowSeatPrices = async () => {
  const result = await ShowModel.collection.updateMany(
    {},
    [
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
    ]
  );

  console.log("Matched shows:", result.matchedCount);
  console.log("Updated shows:", result.modifiedCount);
  console.log("✅ Seat prices updated successfully!");
};

const start = async () => {
  try {
    await mongoose.connect(config.databaseReplicaSet as string);

    console.log("✅ Database connected");

    await fixShowSeatPrices();
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Database disconnected");
  }
};

start();
