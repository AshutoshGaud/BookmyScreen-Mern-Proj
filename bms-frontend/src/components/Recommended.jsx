import React from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { getRecommendedMovies } from "../apis";
import { movies as fallbackMovies } from "../utils/constants";

const Recommended = () => {
  console.log("✅ Recommended Component Rendered");

  const navigate = useNavigate();
  const { city } = useParams();

  const handleNavigate = (movie) => {
    if (!movie?.title) return;

    const formattedTitle = movie.title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    const movieId = movie._id || movie.id;

    navigate(
      `/movies/Maharashtra/${formattedTitle}/${movieId}/ticket`
    );
  };

  const {
    data: recMovies = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["recommendedMovies"],
    queryFn: async () => {
      console.log("🚀 API CALLED");

      const data = await getRecommendedMovies();

      console.log("✅ API RESPONSE:", data);

      return data;
    },
    placeholderData: keepPreviousData,
  });

  console.log("STATE =>", {
    isLoading,
    isError,
    error,
    recMovies,
  });

  if (isLoading) {
    return (
      <p className="text-center py-10 text-red-500">
        Loading Movies...
      </p>
    );
  }

  if (isError) {
    console.error("❌ QUERY ERROR:", error);

    return (
      <p className="text-center py-10 text-red-500">
        Something went wrong!
      </p>
    );
  }

  const displayMovies =
    Array.isArray(recMovies) && recMovies.length
      ? recMovies
      : fallbackMovies;

  console.log("DISPLAY MOVIES:", displayMovies);


  return (
    <div className="w-full py-6 bg-transparent">
      <div className="max-w-screen-xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4">
          Recommended Movies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {displayMovies.map((movie) => (
            <div
              key={movie._id || movie.id}
              onClick={() => handleNavigate(movie)}
              className="cursor-pointer"
            >
              
            <img
              src={
                movie.img ||
                (movie.posterUrl
                  ? movie.posterUrl.startsWith("http")
                    ? movie.posterUrl
                    : `https://bookmyscreen-backend-3j7a.onrender.com/${movie.posterUrl.replace(/^\/+/, "")}`
                  : "")
              }
              alt={movie.title}
              className="w-full h-[300px] object-cover rounded"
            />

              <h3 className="font-semibold mt-2">
                {movie.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommended;