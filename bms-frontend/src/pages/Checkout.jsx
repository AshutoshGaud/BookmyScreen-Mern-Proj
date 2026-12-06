import React, { useEffect, useState} from "react";
import Header from "../components/seat-layout/Header";
import dayjs from "dayjs";
import { FaInfoCircle } from "react-icons/fa";
import { BiSolidOffer } from "react-icons/bi";
import { CiCircleQuestion, CiUser } from "react-icons/ci";

import { useAuth } from "../context/AuthContext";
import { useLocation } from "../context/LocationContext";
import { useSeatContext } from "../context/SeatContext";
import { socket } from "../utils/socket";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { razorpayScript } from "../utils/constants";
import { useMutation } from "@tanstack/react-query";
import {createOrderRazorpay, verifyPaymentRazorpay , bookShow} from "../apis/index";


function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);
  })

};



const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { location } = useLocation();
  const { selectedSeats, showData } = useSeatContext();
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes = 300 seconds
 
const showId = showData?._id;
const userId = user?._id;
const seatIdsKey = selectedSeats
  .map((seat) => seat.seatNumber)
  .join(",");

useEffect(() => {
  if (!showId || !userId || !seatIdsKey) return;

  setTimeLeft(300);

  const interval = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(interval);

        socket.emit("unlock-seats", {
          showId,
          seatIds: seatIdsKey.split(","),
          userId,
        });

        toast.error("Seat lock expired");
        navigate("/");

        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [showId, userId, seatIdsKey, navigate]);


//   return () => clearInterval(interval);
// }, [
//   showData,
//   user,
//   selectedSeats,
//   navigate,
// ]);

/*payment gateway integration start*/

const createOrderMutation = useMutation({
  mutationFn: (reqData) => createOrderRazorpay(reqData),

  onSuccess: (data) => {

  const orderData = data?.data;

  console.log("ORDER DATA =", orderData);

  console.log(
  "RAZORPAY KEY =>",
  import.meta.env.VITE_RAZORPAY_API_KEY
);
  const options = {
  key: import.meta.env.VITE_RAZORPAY_API_KEY,
  amount: orderData.amount,
  currency: orderData.currency,
  order_id: orderData.id,
  name: "BookMyScreen",
  description: "Movie Ticket Booking",

    handler: async function (response) {

  try {

    await verifyPaymentRazorpay({
      razorpay_order_id: response.razorpay_order_id,
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_signature: response.razorpay_signature,
    });

    await bookShow({
      showId: showData._id,

      seats: selectedSeats.map(s => s.seatNumber),

      paymentId: response.razorpay_payment_id,

      bookingFee: {
        ticketPrice: base,
        convenience: tax,
        total,
      },
    });

    socket.emit("unlock-seats", {
      showId: showData._id,
      userId: user._id,
      seatIds: selectedSeats.map(s => s.seatNumber),
    });

    toast.success("Booking Successful");

    navigate("/profile/bookings");

  } catch (err) {

    console.log(err);

    toast.error("Booking Failed");

  }

},
    prefill: {
      name: user?.name,
      email: user?.email,
    },

    theme: {
      color: "#6D28D9",
    },
  };

  const paymentObject = new window.Razorpay(options);

  paymentObject.open();
},

  onError: (err) => {
  console.log("FULL ERROR =", err);
  console.log("RESPONSE =", err?.response);
  console.log("DATA =", err?.response?.data);

  toast.error("Unable to create order");
}
});

const handleBookSeats = async () => {
  try {
    const res = await loadScript(razorpayScript);

    if (!res) {
      toast.error("Razorpay SDK failed to load");
      return;
    }

    const reqData = {
      amount: total,
    };

    createOrderMutation.mutate(reqData);

  } catch (error) {
    console.log(error);
    toast.error(error?.message || "Something went wrong");
  }
};



/*payment gateway integration end*/


const verifyPaymentMutation = useMutation({
  mutationFn: (reqData) => verifyPaymentRazorpay(reqData),

  onSuccess: (data) => {
    toast.success(data?.data?.message);
    navigate("/profile/Bookings");
  },

  onError: (err) => {
    console.log(err);
    toast.error("Payment verification failed");
  },
});


  console.log("DATE =", showData?.date);
  console.log("STARTTIME =", showData?.startTime);
  console.log("FULL SHOWDATA =", showData);
  console.log(selectedSeats)
  console.log(showData);


  const shows = {
    _id: "show123",
    date: "12-10-2025",
    startTime: "07:30 PM",
    movie: {
      title: "Interstellar",
      certification: "UA13+",
      languages: ["English", "Hindi"],
      format: ["2D", "IMAX"],
      posterUrl:
        "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    },
    theatre: {
      name: "PVR Icon",
      city: "Mumbai",
      state: "Maharashtra",
    },
  };

  const bookTicketMutation = useMutation({
  mutationFn: (reqData) => bookShow(reqData),
  onSuccess: (data) => {
    console.log (data);
    toast.success(data?.data?.message);
    socket.emit("unlock-seats", {
      showId: showData._id,
      userId: user._id,
      seatIds: selectedSeats
    })
    navigate("/profile/Bookings");
  },
  onError: (err) => {
    console.log(err);
  }
  })



  /* Convert SeatContext data -> Checkout data */
  const seatData = selectedSeats.map((seat) => {
  if (typeof seat === "string") {
    return {
      type: seat.startsWith("E") ? "PREMIUM" : "EXECUTIVE",
      seatNumber: seat,
      price: seat.startsWith("E") ? 510 : 290,
    };
  }

  return {
    type: seat.type || "EXECUTIVE",
    seatNumber:
      seat.seatNumber ||
      `${seat.row || ""}${seat.number || ""}`,
    price: seat.price || 290,
  };
});

  /* GROUP SEATS */
  const groupSeatsByType = (seats) => {
    const grouped = {};

    seats.forEach((seat) => {
      if (!grouped[seat.type]) grouped[seat.type] = [];
      grouped[seat.type].push(seat.seatNumber);
    });

    return Object.entries(grouped).map(([type, seats]) => ({
      type,
      seats,
    }));
  };

  /* PRICE */
  const base = seatData.reduce((acc, seat) => acc + seat.price, 0);
  const tax = Math.round(base * 0.18);
  const total = base + tax;


  const handlePayment = async () => {
  console.log("🔥 PAY BUTTON CLICKED");

  try {
    console.log("🔥 CALLING CREATE ORDER API");

    const response = await createOrder({
      amount: totalAmount,
      showId: showData._id,
      seats: selectedSeats,
    });

    console.log("🔥 CREATE ORDER RESPONSE", response);

  } catch (error) {
    console.log("🔥 PAYMENT ERROR", error);
  }
};

if (!showData) {
  return (
    <div className="h-screen flex items-center justify-center">
      Loading...
    </div>
  );
}

  return (
  <>
    {/* FLOATING COUNTDOWN */}
    <div className="fixed top-24 right-6 z-50">
  <div
  className={`
    mb-4
    rounded-xl
    p-3
    text-center
    font-bold

    ${
  timeLeft <= 60
    ? "bg-gradient-to-r from-purple-600 to-purple-400 text-white"
    : "bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white"
}
  `}
>
  ⏳ Seat Hold:
  {" "}

  {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
  {String(timeLeft % 60).padStart(2, "0")}
</div>
</div>

    <div className="min-h-screen bg-gray-100">
      <Header type="checkout" showData={shows} />

      <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">

        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          {/* Movie Card */}
          <div className="bg-white rounded-3xl shadow-md p-5 flex gap-5">
            <img
              src={showData.movie.posterUrl}
              alt={showData.movie.title}
              className="w-24 h-36 rounded-xl object-cover"
            />

            <div>
              <h2 className="text-2xl font-bold">
                {showData.movie.title}
              </h2>

              <p className="text-gray-500 mt-1">
                {shows.movie.certification} |{" "}
                {shows.movie.languages.join(", ")} |{" "}
                {shows.movie.format.join(", ")}
              </p>

            <p className="mt-2 text-gray-600">
              {showData?.date} | {showData?.startTime}
            </p>

              <p className="text-gray-600">
                {showData?.theater?.name}, {showData?.theater?.city}
              </p>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="bg-white rounded-3xl shadow-md p-6">
            <p className="font-semibold border-b pb-4">
              {dayjs(showData?.date, "DD-MM-YYYY").format("D MMM YYYY")} • {showData?.startTime}
            </p>

            <div className="flex justify-between mt-5">
              <p className="font-medium">
                {seatData.length} Tickets
              </p>

              <div className="text-right">
                {groupSeatsByType(seatData).map(
                  ({ type, seats }) => (
                    <p key={type}>
                      {type} - {seats.join(", ")}
                    </p>
                  )
                )}
              </div>
            </div>

            <div className="mt-5 border-t pt-4">
              <div className="flex justify-between">
                <span>Base Amount</span>
                <span>₹{base}</span>
              </div>

              <div className="flex justify-between mt-2">
                <span>GST (18%)</span>
                <span>₹{tax}</span>
              </div>

              <div className="flex justify-between font-bold text-lg mt-4">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-yellow-800">
              <FaInfoCircle />
              No cancellation after payment
            </p>
          </div>

          {/* Offers */}
          <div className="bg-white rounded-2xl shadow-sm p-5 flex justify-between">
            <p className="flex items-center gap-2">
              <BiSolidOffer />
              Offers
            </p>

            <button className="text-blue-600 font-medium">
              View Offers
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-md p-6">
            <h3 className="font-bold text-lg mb-4">
              Payment Summary
            </h3>

            <div className="flex justify-between">
              <span>Order Amount</span>
              <span>₹{base}</span>
            </div>

            <div className="flex justify-between mt-2">
              <span>GST</span>
              <span>₹{tax}</span>
            </div>

            <div className="flex justify-between border-t mt-4 pt-4 font-bold text-lg">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6">
            <h3 className="font-bold text-lg mb-4">
              Your Details
            </h3>

            <div className="flex gap-3">
              <CiUser size={28} />

              <div>
                <p className="font-semibold">
                  {user?.name || "Guest User"}
                </p>

                <p className="text-gray-600">
                  +91 {user?.phone || "N/A"}
                </p>

                <p className="text-gray-600">
                  {user?.email || "N/A"}
                </p>

                <p className="text-gray-600">
                  {location || "Mumbai"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-5 cursor-pointer">
            <p className="flex items-center gap-2">
              <CiCircleQuestion />
              Terms & Conditions
            </p>
          </div>

          <button
  onClick={() => {
    console.log("BUTTON CLICKED");
    alert("BUTTON CLICKED");
    handleBookSeats();
  }}
  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl py-4 font-bold text-lg shadow-lg hover:scale-[1.02] transition"
>
  Pay ₹{total}
</button>
        </div>
      </div>
    </div>
  </>
)
  
};

export default Checkout;