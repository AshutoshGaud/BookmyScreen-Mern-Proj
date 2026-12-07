
import React, { useEffect, useState } from "react";
import Header from "../components/seat-layout/Header";
import Footer from "../components/seat-layout/Footer";
import { useParams } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getShowById } from "../apis";
import screenImg from "../assets/screen.png";
import { useSeatContext } from "../context/SeatContext";
import { socket } from "../utils/socket";
import { toast } from "react-toastify";

const Seat = ({ seat, row, selectedSeats, lockedSeats, onClick }) => {
  const seatId = `${row}${seat.number}`;
  const isLocked = lockedSeats.includes(seatId);

  const isSelected = selectedSeats.some(
    (s) => s.seatNumber === seatId
  );

  return (
    <button
      onClick={onClick}
      disabled={seat.status === "occupied" || isLocked}
      className={`
        w-9 h-9 rounded-md text-xs font-medium border
        flex items-center justify-center transition-all duration-200
        ${
          seat.status === "occupied"
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : isLocked
            ? "bg-red-500 text-white cursor-not-allowed"
            : isSelected
            ? "bg-purple-600 text-white scale-105 shadow-md"
            : "bg-white border-gray-400 hover:bg-purple-100 hover:scale-105"
        }
      `}
    >
      {seat.status === "occupied"
        ? "X"
        : isLocked
        ? "🔒"
        : seat.number}
    </button>
  );
};

const SeatLayout = () => {
  const { showId } = useParams();
  const [lockedSeats, setLockedSeats] = useState([]);

  const {
    selectedSeats,
    setSelectedSeats,
    setShowData,
  } = useSeatContext();

  const { data: showData } = useQuery({
    queryKey: ["show", showId],
    queryFn: async () => await getShowById(showId),
    placeholderData: keepPreviousData,
    enabled: !!showId,
    select: (res) => res.data,
  });

  useEffect(() => {
  if (showData) {
    console.log("========== SHOW DATA ==========");
    console.log("PRICE MAP:", showData.priceMap);
    console.log("FIRST SEAT ROW:", showData.seatLayout?.[0]);
    console.log(
      "ALL ROW TYPES:",
      showData.seatLayout?.map((row) => ({
        row: row.row,
        type: row.type,
        price: row.price,
      }))
    );
  }
}, [showData]);

  useEffect(() => {
    if (showData) {
      setShowData(showData);
    }
  }, [showData, setShowData]);

  useEffect(() => {
    setSelectedSeats([]);
    setLockedSeats([]);
  }, [showId, setSelectedSeats]);

  // Socket connection
  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    const handleConnect = () => {
      console.log("CONNECTED:", socket.id);
    };

    socket.on("connect", handleConnect);

    return () => {
      socket.off("connect", handleConnect);
    };
  }, []);

  // Socket seat lock listeners
  useEffect(() => {
    if (!showId) return;

    const handleSeatLocked = ({
      seatIds,
      showId: incomingShowId,
    }) => {
      if (incomingShowId !== showId) return;

      setLockedSeats((prev) =>
        [...new Set([...prev, ...seatIds])]
      );
    };

    const handleSeatLockedFailed = ({ alreadyLocked = [] }) => {
      toast.error(
        `Seats already locked: ${alreadyLocked.join(", ")}`
      );
    };

    const handleInitialLocks = ({ seatIds = [] }) => {
      setLockedSeats(seatIds);
    };

    socket.on("seat-locked", handleSeatLocked);
    socket.on("seat-locked-failed", handleSeatLockedFailed);
    socket.on("locked-seats-initials", handleInitialLocks);

    socket.emit("join-show", { showId });

    return () => {
      socket.off("seat-locked", handleSeatLocked);
      socket.off("seat-locked-failed", handleSeatLockedFailed);
      socket.off("locked-seats-initials", handleInitialLocks);
    };
  }, [showId]);

  useEffect(() => {
  if (showData?.seatLayout) {
    console.log(
      "ACTUAL SEAT DATA:",
      JSON.stringify(showData.seatLayout[0], null, 2)
    );

    console.log(
      "PRICE MAP:",
      JSON.stringify(showData.priceMap, null, 2)
    );
  }
}, [showData]);

  // Get correct seat price
  const getSeatType = (row, type) => {
  if (type) return type.toUpperCase();

  if (["A", "B"].includes(row)) return "NORMAL";
  if (["C", "D", "E"].includes(row)) return "EXECUTIVE";
  if (["F", "G"].includes(row)) return "PREMIUM";

  return "UNKNOWN";
};

const getSeatPrice = (row, type, rowPrice) => {
  const seatType = getSeatType(row, type);

  const priceMap = {
    NORMAL: 190,
    EXECUTIVE: 290,
    PREMIUM: 510,
  };

  const price = Number(rowPrice);

  return Number.isFinite(price) && price > 0
    ? price
    : priceMap[seatType] || 0;
};

  // Select / unselect seat
  const handleSelectSeat = (row, seatNumber, type, price) => {
    const seatId = `${row}${seatNumber}`;

    setSelectedSeats((prev) => {
      const exists = prev.find(
        (s) => s.seatNumber === seatId
      );

      if (exists) {
        return prev.filter(
          (s) => s.seatNumber !== seatId
        );
      }

      return [
        ...prev,
        {
          seatNumber: seatId,
          type,
          price: Number(price) || 0,
        },
      ];
    });
  };

  // Group seats by type
  const groupedSeats = showData?.seatLayout
  ? Object.entries(
      showData.seatLayout.reduce((acc, curr) => {
        const seatType = getSeatType(curr.row, curr.type);
        const key = seatType.toLowerCase();

        if (!acc[key]) {
          acc[key] = {
            label: seatType,
            price: getSeatPrice(curr.row, curr.type, curr.price),
            rows: [],
          };
        }

        acc[key].rows.push(curr);

        return acc;
      }, {})
    )
  : [];

  return (
    <div className="h-screen flex flex-col bg-gray-50">

      {/* HEADER */}
      <div className="fixed top-0 w-full z-10">
        <Header showData={showData} />
      </div>

      {/* SEATS */}
      <div className="flex-1 mt-[180px] mb-[110px] overflow-auto px-2 sm:px-4 py-6">
        <div className="max-w-5xl mx-auto">

          {groupedSeats.map(
            ([type, { label, price, rows }]) => (
              <div key={type} className="mb-10">

                <h2 className="text-center font-semibold text-gray-700 mb-4">
                  {label} - ₹{price}
                </h2>

                <div className="flex flex-col items-center gap-3">

                  {rows
                    .sort((a, b) =>
                      a.row.localeCompare(b.row)
                    )
                    .map((rowObj) => (
                      <div
                        key={rowObj.row}
                        className="flex items-center gap-2 w-max mx-auto"
                      >
                        <span className="w-5 text-xs">
                          {rowObj.row}
                        </span>

                        <div className="flex gap-1.5 sm:gap-2 w-max">
                          {rowObj.seats?.map((seat, i) => (
                            <React.Fragment key={i}>

                              {seat.number === 6 && (
                                <div className="w-4"></div>
                              )}

                              <Seat
                                seat={seat}
                                row={rowObj.row}
                                selectedSeats={selectedSeats}
                                lockedSeats={lockedSeats}
                                onClick={() =>
                                handleSelectSeat(
                                  rowObj.row,
                                  seat.number,
                                  getSeatType(rowObj.row, rowObj.type),
                                  getSeatPrice(rowObj.row, rowObj.type, rowObj.price)
                                )
                              }
                              />

                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    ))}

                </div>
              </div>
            )
          )}

          {/* SCREEN */}
          <div className="mt-12 flex flex-col items-center">
            <img
              src={screenImg}
              alt="screen"
              className="w-[280px] max-w-full sm:w-[320px]"
            />

            <p className="text-xs text-gray-500 mt-2">
              All eyes this way 👀
            </p>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className="fixed bottom-0 w-full bg-white border-t p-3">
        <Footer
          selectedSeats={selectedSeats}
          showData={showData}
        />
      </div>

    </div>
  );
};

export default SeatLayout;
