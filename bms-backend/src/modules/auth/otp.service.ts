import crypto from "crypto";
import { config } from "../../config/config";
import { Resend } from "resend";

// Resend email service
const resend = new Resend(process.env.RESEND_API_KEY);

// Generate OTP
export const generateOTP = (): number => {
  return crypto.randomInt(1000, 9999);
};

// Hash OTP
export const hashOTP = (data: string): string => {
  if (!config.hashingSecret) {
    throw new Error("Hashing secret is not defined");
  }

  return crypto
    .createHmac("sha256", config.hashingSecret)
    .update(data)
    .digest("hex");
};

// Verify OTP
export const verifyOTP = (
  hashedOTP: string,
  data: string
): boolean => {
  const newHashedOTP = hashOTP(data);
  return newHashedOTP === hashedOTP;
};

// Send OTP Email
export const sendOTPEmail = async (
  email: string,
  otp: number
): Promise<string | undefined> => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is missing");
  }

  const { data, error } = await resend.emails.send({
    from: "bookMyScreen <onboarding@resend.dev>",
    to: email,
    subject: "Your OTP for bookMyScreen",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Welcome to bookMyScreen!</h2>
        <p>Use the OTP below to verify your account:</p>
        <h1 style="letter-spacing: 5px;">${otp}</h1>
        <p>This OTP will expire in 2 minutes.</p>
        <p>If you didn't request this OTP, please ignore this email.</p>
      </div>
    `,
  });

  if (error) {
    console.error("RESEND EMAIL ERROR:", error);
    throw new Error(error.message);
  }

  return data?.id;
};
