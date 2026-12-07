import React from "react";
import { MdChair } from "react-icons/md";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getUserBookings } from "../../apis";

const BookingHistory = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["Bookings"],
    queryFn: getUserBookings,
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return (
      <div className="px-6">
        <h3 className="text-xl font-semibold mb-4">Your Orders</h3>
        <p>Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="px-6">
        <h3 className="text-xl font-semibold mb-4">Your Orders</h3>
        <p className="text-red-500">
          Error fetching booking history.
        </p>
      </div>
    );
  }

  const bookings = data?.data?.bookings || [];

  if (bookings.length === 0) {
    return (
      <div className="px-6">
        <h3 className="text-xl font-semibold mb-4">Your Orders</h3>
        <p>No bookings found.</p>
      </div>
    );
  }

  return (
    <div className="px-0 sm:px-6 rounded-md w-full">
      <h3 className="text-xl font-semibold mb-4">
        Your Orders
      </h3>

      {bookings.map((booking) => (
        <div
          key={booking._id}
          className="bg-white p-3 sm:p-5 rounded-md mb-4 w-full"
        >
          <div className="flex gap-3 sm:gap-8 items-start">

            <img
              src={booking.showId.movie.posterUrl}
              alt=""
              className="w-24 h-36 sm:w-28 sm:h-40 shrink-0 rounded object-cover"
            />

            <div className="flex-1">

              <h2 className="text-base sm:text-xl font-semibold break-words">
                {booking.showId.movie.title}
              </h2>

              <p className="text-gray-500">
                {booking.showId.format}
              </p>

              <p className="mt-2">
                {booking.showId.date} • {booking.showId.startTime}
              </p>

              <p>
                {booking.showId.theater.name}
              </p>

              <p className="mt-2 flex items-center gap-2">
                <MdChair />
                {booking.seats.join(", ")}
              </p>

              <p className="mt-2">
                Payment :
                {" "}
                {booking.paymentMethod.toUpperCase()}
              </p>

              <p>
                Booking ID :
                {" "}
                {booking.bookingRef}
              </p>

              <p>
                Total :
                {" "}
                ₹{booking.bookingFee.total}
              </p>

            </div>

          </div>
        </div>
      ))}
    </div>
  );
};

export default BookingHistory;