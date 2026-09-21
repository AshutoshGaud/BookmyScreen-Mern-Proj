import { Router } from "express";
import * as paymentController from "./payment.controller";
import { isVerifiedUser } from "../../middlewares/auth.middleware";


const router = Router();

router.post("/create-order", isVerifiedUser ,paymentController.createOrder);
router.post("/verify-payment", isVerifiedUser ,paymentController.verifyPayment);

export default router;
