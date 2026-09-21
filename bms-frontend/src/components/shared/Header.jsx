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

  console.log("HEADER USER =>", user);

  return (
    <div className="w-full text-sm bg-white">
      {/* Top Navbar */}
      <div className="px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center py-3">
          
          {/* LEFT SIDE */}
          <div className="flex items-center space-x-4">
            <img
              src={mainLogo}
              alt="logo"
              className="h-8 object-contain cursor-pointer"
              onClick={() => navigate("/")}
            />

            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="border border-gray-300 rounded px-4 py-1.5 w-[400px] text-sm outline-none"
              />

              <FaSearch className="absolute right-2 top-2.5 text-gray-500" />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center space-x-6">
            
            {/* LOCATION */}
            <div className="flex items-center space-x-2 cursor-pointer">
              <img
                src={map}
                alt="location"
                className="w-8 h-8"
              />

              <p>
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
              <div className="flex items-center gap-3">
                <div
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-2 cursor-pointer text-sm font-medium border border-gray-300 px-3 py-2 rounded-full hover:bg-gray-100"
                >
                  <FaUser className="text-gray-500" />

                  <span>
                    Hello, {user?.name || "User"} ▼
                  </span>
                </div>

                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-3 py-2 rounded text-xs hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={toggleModal}
                className="bg-[#f84464] cursor-pointer text-white px-4 py-1.5 rounded text-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Navbar */}
      <div className="bg-[#f2f2f2] px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center py-2 text-gray-700">
          
          <div className="flex items-center space-x-6 font-medium">
            <span
              onClick={() => navigate("/movies")}
              className="cursor-pointer hover:text-red-500"
            >
              Movies
            </span>

            <span className="cursor-pointer hover:text-red-500">
              Streams
            </span>

            <span className="cursor-pointer hover:text-red-500">
              Events
            </span>

            <span className="cursor-pointer hover:text-red-500">
              Plays
            </span>

            <span className="cursor-pointer hover:text-red-500">
              Sports
            </span>

            <span className="cursor-pointer hover:text-red-500">
              Activities
            </span>
          </div>

          <div className="flex items-center space-x-6 text-sm">
            <span className="cursor-pointer hover:underline">
              ListYourShow
            </span>

            <span className="cursor-pointer hover:underline">
              Corporates
            </span>

            <span className="cursor-pointer hover:underline">
              Offers
            </span>

            <span className="cursor-pointer hover:underline">
              Gift Cards
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      <SignInModal />
    </div>
  );
};

export default Header;