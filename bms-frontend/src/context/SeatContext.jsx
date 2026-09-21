import { createContext, useContext, useState } from "react";

const SeatContext = createContext();

export const SeatProvider = ({ children }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showData, setShowData] = useState(null);

  const [lockedSeats, setLockedSeats] = useState([]);

  return (
    <SeatContext.Provider
      value={{
        selectedSeats,
        setSelectedSeats,
        showData,
        setShowData,
        lockedSeats,
        setLockedSeats,
      }}
    >
      {children}
    </SeatContext.Provider>
  );
};

export const useSeatContext = () => useContext(SeatContext);