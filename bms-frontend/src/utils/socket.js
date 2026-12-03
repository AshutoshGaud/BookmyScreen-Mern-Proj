
import { io } from "socket.io-client";

export const socket = io("https://bookmyscreen-backend-3j7a.onrender.com", {
  withCredentials: true,
});
 