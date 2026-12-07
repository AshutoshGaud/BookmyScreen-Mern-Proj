
import express from "express";
import * as AuthController from "./auth.controller";
import * as DemoController from "./demo.controller";
import { isVerifiedUser } from "../../middlewares/auth.middleware";

const router = express.Router();

router.post("/send-otp", AuthController.sendOtp);

router.post("/verify-otp", (req, res, next) => {
  AuthController.verifyOTP(req, res, next);
});

router.post("/demo-login", DemoController.demoLogin);

router.post("/logout", isVerifiedUser, AuthController.logout);

export default router;
