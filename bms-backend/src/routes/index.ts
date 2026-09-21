import express from "express";
import movieRouter from "../modules/movie/movie.route";
import theaterRouter from "../modules/theater/theater.routes";
import showRouter from "../show/show.routes";
import userRouter from "../modules/user/user.route";
import authRouter from "../modules/auth/auth.route";
import paymentRouter from "../modules/payment/payment.route";
import bookingRouter from "../modules/booking/booking.route";

const router = express.Router();

router.use("/movies", movieRouter);
router.use("/theaters", theaterRouter);
router.use("/shows", showRouter);
router.use("/users", userRouter);
router.use("/auth", authRouter);
router.use("/payment", paymentRouter);

// ✅ CHANGE THIS
router.use("/bookings", bookingRouter);

export default router;