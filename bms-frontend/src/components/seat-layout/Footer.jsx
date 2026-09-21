import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { socket } from "../../utils/socket";

const Footer = ({
  selectedSeats = [],

  showData,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const totalPrice = selectedSeats.reduce(
    (total, seat) => total + seat.price,
    0
  );

 const handleProceed = () => {
  if (!selectedSeats.length) return;

  console.log("SOCKET STATUS:", socket.connected);

  const payload = {
    showId: showData?._id,
    seatIds: selectedSeats.map(
      (seat) => seat.seatNumber
    ),
    userId: user?._id,
  };

  console.log("LOCK REQUEST:", payload);

  socket.emit("lock-seats", payload);

  console.log("Lock seat event emitted");

  navigate("/checkout");
};

  if (selectedSeats.length > 0) {
    return (
      <div className="bg-white border-t shadow-[0_-4px_15px_rgba(0,0,0,0.08)] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <p className="font-semibold text-lg text-gray-800">
              {selectedSeats.length} Seat
              {selectedSeats.length > 1 ? "s" : ""}
              {" "}Selected
            </p>

            <p className="text-sm text-gray-500">
              {selectedSeats
                .map((seat) => seat.seatNumber)
                .join(", ")}
            </p>

            <p className="text-green-600 font-bold mt-1">
              Total: ₹{totalPrice}
            </p>
          </div>

          <button
            onClick={handleProceed}
            className="
              px-8 py-3
              bg-gradient-to-r
              from-purple-600
              to-indigo-600
              text-white
              rounded-xl
              font-semibold
              shadow-lg
              hover:scale-105
              transition-all
              duration-200
            "
          >
            Proceed →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center py-3 bg-white">
      <p className="text-xs font-bold text-purple-600 tracking-[3px]">
        SCREEN THIS WAY
      </p>

      <div className="flex gap-6 text-xs mt-3">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border border-gray-400 rounded"></div>
          <p>Available</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300 rounded flex items-center justify-center text-[10px]">
            ×
          </div>
          <p>Occupied</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-600 rounded"></div>
          <p>Selected</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;