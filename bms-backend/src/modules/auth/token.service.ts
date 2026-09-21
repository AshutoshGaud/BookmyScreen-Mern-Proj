import jwt, { JwtPayload } from "jsonwebtoken";
import { ITokenPayload } from "./auth.interface";
import { RefreshTokenModel } from "./refresh.model";
import { config } from "../../config/config";

// generate tokens
export const generateToken = (
  payload: ITokenPayload
): { accessToken: string; refreshToken: string } => {

  const ACCESS_SECRET = config.accessTokenSecret;
  const REFRESH_SECRET = config.refreshTokenSecret;

  if (!ACCESS_SECRET || !REFRESH_SECRET) {
    console.log("ACCESS_SECRET =", ACCESS_SECRET);
    console.log("REFRESH_SECRET =", REFRESH_SECRET);
    throw new Error("JWT secrets are not defined");
  }

  const accessToken = jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: "1h",
  });

  const refreshToken = jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};

export const storeRefreshToken = async (
  userId: string,
  refreshToken: string
): Promise<void> => {
  await RefreshTokenModel.create({
    userId,
    token: refreshToken,
  });
};

export const verifyAccessToken = (
  token: string
): ITokenPayload | JwtPayload => {
  return jwt.verify(
    token,
    config.accessTokenSecret
  ) as ITokenPayload | JwtPayload;
};

export const verifyRefreshToken = (
  token: string
): ITokenPayload | JwtPayload => {
  return jwt.verify(
    token,
    config.refreshTokenSecret
  ) as ITokenPayload | JwtPayload;
};

export const findRefreshToken = async (
  userId: string,
  token: string
) => {
  return await RefreshTokenModel.findOne({
    userId,
    token,
  });
};

export const deleteRefreshToken = async (
  token: string
) => {
  return await RefreshTokenModel.findOneAndDelete({
    token,
  });
};

export const updateRefreshToken = async (
  userId: string,
  newToken: string
): Promise<void> => {
  await RefreshTokenModel.updateOne(
    { userId },
    { token: newToken },
    { upsert: true }
  );
};