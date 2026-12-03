
import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export const getShowById = async (id) => {
  const res = await axios.get(`${API_URL}/shows/${id}`);
  return res.data;
};

export const getshowsByMovieAndLocation = async (
  movieId,
  location,
  date
) => {
  const res = await axios.get(
    `${API_URL}/shows?movieId=${movieId}&location=${location}&date=${date}`
  );

  return res.data;
};
