
import { Request, Response, NextFunction } from "express";
import * as TokenService from "./token.service";
import { userModel } from "../user/user.model";

export const demoLogin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const email = "bookmyscreen.demo@gmail.com";

    // Create demo user or update existing demo account
    const user = await userModel.findOneAndUpdate(
      { email },
      {
        $set: {
          name: "BookMyScreen Demo",
          role: "demo",
          activateUser: true,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    if (!user?._id) {
      throw new Error("Demo user creation failed");
    }

    // Generate JWT tokens
    const { accessToken, refreshToken } =
      TokenService.generateToken({
        _id: user._id.toString(),
        email: user.email,
      });

    // Store refresh token
    await TokenService.storeRefreshToken(
      user._id.toString(),
      refreshToken
    );

    // Set authentication cookies
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
      maxAge: 1000 * 60 * 60,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    res.status(200).json({
      auth: true,
      user,
      demo: true,
    });

  } catch (error) {
    next(error);
  }
};
