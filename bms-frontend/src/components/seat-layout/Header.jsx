import React from "react";
import mainLogo from "../../assets/main-icon.png";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { useAuth } from "../../context/AuthContext";

dayjs.extend(customParseFormat);

const Header = ({ showData, type }) => {
  const navigate = useNavigate();

  const { toggleModal, user, logout } = useAuth();

  
return (
  <>
    <div className="border-b border-gray-200 shadow-sm bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3 px-4 md:px-6">

        {/* Logo */}
        <div className="flex items-center justify-between">
          <img
            onClick={() => navigate("/")}
            src={mainLogo}
            alt="bookMyScreen"
            className="h-6 md:h-8 object-contain cursor-pointer"
          />

          {/* Mobile Auth */}
          <div className="sm:hidden">
            {!user ? (
              <button onClick={toggleModal}
                className="bg-[#f84464] text-white px-3 py-1.5 rounded text-sm">
                Sign In
              </button>
            ) : (
              <button onClick={logout}
                className="bg-green-600 text-white px-3 py-1.5 rounded text-sm">
                Logout
              </button>
            )}
          </div>
        </div>

        {/* Center Content */}
        <div className="text-center min-w-0 flex-1">
          {type === "checkout" ? (
            <h2 className="font-bold text-gray-900 text-lg">
              Review Your Booking
            </h2>
          ) : (
            <>
              <h2 className="font-bold text-base md:text-xl">
                {showData?.movie?.title || "Loading..."}
              </h2>

              <p className="text-xs text-gray-500 font-semibold break-words">
                {showData?.date
                  ? dayjs(showData.date, "DD-MM-YYYY").format("D MMMM YYYY")
                  : "Loading..."}
                {" | "}{showData?.startTime}
                {" | "}{showData?.theater?.name}
                {", "}{showData?.theater?.city}
              </p>
            </>
          )}
        </div>

        {/* Desktop Auth */}
        <div className="hidden sm:flex items-center gap-3">
          {!user ? (
            <button onClick={toggleModal}
              className="bg-[#f84464] text-white px-4 py-1.5 rounded text-sm">
              Sign In
            </button>
          ) : (
            <>
              <span className="font-medium text-sm">
                Hello, {user?.name || user?.email}
              </span>
              <button onClick={logout}
                className="bg-green-600 text-white px-4 py-1.5 rounded text-sm">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>

    {/* Show Timings */}
    {type !== "checkout" && (
      <>
        <div className="bg-white pt-4">
          <div className="mx-auto px-4 md:px-6 pb-4 flex flex-wrap items-center gap-4 max-w-7xl">
            <div className="text-sm text-gray-700">
              <p className="text-xs text-gray-500 font-medium">
                {dayjs(showData?.date, "DD-MM-YYYY").format("ddd")}
              </p>
              <p className="text-sm font-semibold text-gray-700">
                {dayjs(showData?.date, "DD-MM-YYYY").format("DD MMMM")}
              </p>
            </div>

            <button className="border rounded-[14px] px-5 sm:px-8 py-3 text-sm border-black font-medium bg-gray-200">
              {showData?.startTime}
              <p className="text-[10px] text-gray-500 -mt-1">
                {showData?.audioType?.toUpperCase()}
              </p>
            </button>
          </div>
        </div>

        <hr className="my-2 border-gray-300 max-w-7xl mx-auto" />
      </>
    )}
  </>
);
}

export default Header;