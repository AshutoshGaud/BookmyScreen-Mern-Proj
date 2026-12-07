
import { useNavigate } from "react-router-dom";
import { useLocation } from "../../context/LocationContext";
import { useAuth } from "../../context/AuthContext";

import mainLogo from "../../assets/main-icon.png";
import { FaSearch, FaUser } from "react-icons/fa";

import map from "../../assets/pin.gif";
import SignInModal from "./SignInModel";

const Header = () => {
  const navigate = useNavigate();

  const { location, loading, error } = useLocation();
  const { toggleModal, user, logout } = useAuth();

  return (
    <div className="w-full text-sm bg-white">
      {/* Top Navbar */}
      <div className="px-3 md:px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-3 py-3">

          {/* LEFT SIDE */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">

            <img
              src={mainLogo}
              alt="logo"
              className="h-8 w-fit object-contain cursor-pointer"
              onClick={() => navigate("/")}
            />

            <div className="relative w-full sm:w-[250px] md:w-[400px]">
              <input
                type="text"
                placeholder="Search..."
                className="border border-gray-300 rounded px-4 py-1.5 w-full text-sm outline-none"
              />

              <FaSearch className="absolute right-2 top-2.5 text-gray-500" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-4">

            {/* LOCATION */}
            <div className="flex items-center gap-1 cursor-pointer min-w-0">
              <img
                src={map}
                alt="location"
                className="w-6 h-6 shrink-0"
              />

              <p className="truncate max-w-[110px] sm:max-w-none text-xs sm:text-sm">
                {loading
                  ? "Loading..."
                  : error
                  ? "Select City"
                  : location || "Select City"}{" "}
                ▼
              </p>
            </div>

            {/* USER / SIGN IN */}
            {user ? (
              <div className="flex items-center gap-2 shrink-0">

                <div
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-1 cursor-pointer text-xs sm:text-sm font-medium border border-gray-300 px-2 sm:px-3 py-2 rounded-full hover:bg-gray-100"
                >
                  <FaUser className="text-gray-500" />

                  <span className="max-w-[85px] truncate">
                    Hello, {user?.name || "User"} ▼
                  </span>
                </div>

                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-2 sm:px-3 py-2 rounded text-xs hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={toggleModal}
                className="bg-[#f84464] cursor-pointer text-white px-4 py-1.5 rounded text-sm shrink-0"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Navbar */}
      <div className="bg-[#f2f2f2] px-4 md:px-8 overflow-x-auto">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-8 py-3 min-w-max text-gray-700">

          <div className="flex items-center gap-6 font-medium">
            <span
              onClick={() => navigate("/movies")}
              className="cursor-pointer hover:text-red-500"
            >
              Movies
            </span>

            <span className="cursor-pointer hover:text-red-500">Streams</span>
            <span className="cursor-pointer hover:text-red-500">Events</span>
            <span className="cursor-pointer hover:text-red-500">Plays</span>
            <span className="cursor-pointer hover:text-red-500">Sports</span>
            <span className="cursor-pointer hover:text-red-500">Activities</span>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <span className="cursor-pointer hover:underline">ListYourShow</span>
            <span className="cursor-pointer hover:underline">Corporates</span>
            <span className="cursor-pointer hover:underline">Offers</span>
            <span className="cursor-pointer hover:underline">Gift Cards</span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <SignInModal />
    </div>
  );
};

export default Header;
