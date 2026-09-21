
import { Request, Response, NextFunction } from "express";
import * as paymentService from "./payment.service";

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const order = await paymentService.createOrder(req.body);
        res.status(201).json(order);
        
    } catch (error) {
   console.log("RAZORPAY ERROR =", error);
   next(error);
}
}

export const verifyPayment = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const isValid = await paymentService.verifyPayment(req.body);

    if (!isValid) {
      res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "Payment verified successfully!",
    });
  } catch (error) {
    next(error);
  }
};