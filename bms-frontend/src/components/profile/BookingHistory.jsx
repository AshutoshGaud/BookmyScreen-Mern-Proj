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
    <div className="px-6 rounded-md">
      <h3 className="text-xl font-semibold mb-4">
        Your Orders
      </h3>

      {bookings.map((booking) => (
        <div
          key={booking._id}
          className="bg-white p-5 rounded-md mb-4"
        >
          <div className="flex gap-8">

            <img
              src={booking.showId.movie.posterUrl}
              alt=""
              className="w-28 h-40 rounded object-cover"
            />

            <div className="flex-1">

              <h2 className="text-xl font-semibold">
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