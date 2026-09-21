import Razorpay from "razorpay";

import { config } from "../../config/config";
import { generateUniqueId } from "../../utils";

import BookingModel from "./booking.model";
import { updateSeatStatus } from "../../show/show.service";

export const createBooking = async (
  bookingData: any,
  userId: string
) => {

  const {
    showId,
    seats,
    paymentId,
    bookingFee,
  } = bookingData;


  if (
    !showId ||
    !paymentId ||
    !bookingFee ||
    !seats ||
    seats.length === 0
  ) {
    throw new Error("Missing booking details");
  }


  const bookingRef = generateUniqueId();


  try {

    const razorpay = new Razorpay({
      key_id: config.razorpaykey,
      key_secret: config.razorpaysecret,
    });


    // Verify Razorpay payment

    const payment = await razorpay.payments.fetch(paymentId);


    if (!payment) {
      throw new Error("Payment not found");
    }


    if (payment.status !== "captured") {
      throw new Error("Payment not captured");
    }



    // Create Booking

    const booking = await BookingModel.create({

      bookingRef,

      userId,

      showId,

      seats,

      paymentId,

      paymentMethod: payment.method,

      bookingFee,

      status: "CONFIRMED",

    });



    // Update seats status

    for (const seat of seats) {

      const row = seat.charAt(0);

      const number = parseInt(
        seat.substring(1)
      );


      await updateSeatStatus(
        showId,
        row,
        number,
        "BOOKED"
      );

    }



    return booking;


  } catch (err) {

    console.log(
      "CREATE BOOKING ERROR:",
      err
    );

    throw err;

  }

};



export const getAllBookings = async (
  userId: string
) => {

  return await BookingModel.find({
    userId,
  })
    .populate({
      path: "showId",
      populate: [
        {
          path: "movie",
        },
        {
          path: "theater",
        },
      ],
    })
    .sort({
      createdAt: -1,
    });

};