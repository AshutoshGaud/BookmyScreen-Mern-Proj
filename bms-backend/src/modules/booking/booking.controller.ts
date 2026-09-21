import * as BookingService from "./booking.service";
import { Request, Response, NextFunction } from "express";

export const createBooking = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const booking = await BookingService.createBooking(req.body, req.user.id);
        res.json({
            success: true,
            message: "Booking successfully",
            booking
        }).status(201);

    } catch (error) {
        next(error);
    }

}

export const getUserBookingsHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const bookings = await BookingService.getAllBookings(req.user.id);
        res.json({
            success: true,
            message: "User booking fatched successfully",
            bookings
        }).status(200);
    } catch (error) {
        next(error);
    }
}