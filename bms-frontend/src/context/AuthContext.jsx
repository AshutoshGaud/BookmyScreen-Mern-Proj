
import { createContext, useContext, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  sendOTP,
  verifyOTP,
  activate,
  demoLogin as demoLoginApi,
} from "../apis";
import { toast } from "react-hot-toast";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [step, setStep] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [authData, setAuthData] = useState(null);
  const [email, setEmail] = useState("");
  const [hash, setHash] = useState("");

  // SEND OTP
  const sendOtpMutation = useMutation({
    mutationFn: (email) => sendOTP({ email }),
  });

  // VERIFY OTP
  const verifyOtpMutation = useMutation({
    mutationFn: (data) => verifyOTP(data),
  });

  // ACTIVATE USER
  const activateMutation = useMutation({
    mutationFn: (data) => activate(data),
  });

  // DEMO LOGIN
  const demoLoginRequest = async () => {
    try {
      const res = await demoLoginApi();

      const demoUser = res.data?.user;

      if (!demoUser) {
        throw new Error("Demo login failed");
      }

      setUser(demoUser);

      localStorage.setItem(
        "user",
        JSON.stringify(demoUser)
      );

      setShowModal(false);
      setStep(1);
      setAuthData(null);
      setEmail("");
      setHash("");

      toast.success("Demo login successful!");

    } catch (error) {
      console.log("DEMO LOGIN ERROR:", error);

      toast.error(
        error.response?.data?.message || "Demo login failed"
      );
    }
  };

  const toggleModal = () => {
    setShowModal((prev) => !prev);
    if (step !== 1) setStep(1);
  };

  // SEND OTP REQUEST
  const sendOtpRequest = (email, onNext) => {
    sendOtpMutation.mutate(email, {
      onSuccess: (res) => {
        setAuthData(res.data);
        setHash(res.data?.hash);
        setEmail(email);
        toast.success("OTP sent");
        onNext && onNext();
      },
      onError: (err) => {
        toast.error(
          err.response?.data?.message || "OTP failed"
        );
      },
    });
  };

  // VERIFY OTP REQUEST
  const verifyOtpRequest = (otp, onNext) => {
    verifyOtpMutation.mutate(
      { email, otp, hash },
      {
        onSuccess: (res) => {
          setAuthData(res.data);

          if (res.data?.user?.activateUser) {
            setUser(res.data.user);

            localStorage.setItem(
              "user",
              JSON.stringify(res.data.user)
            );

            setShowModal(false);
            toast.success("Login successful");
            return;
          }

          toast.success("OTP verified");
          onNext && onNext();
        },
        onError: () => toast.error("Invalid OTP"),
      }
    );
  };

  // ACTIVATE USER
  const activateUserRequest = (name, phone) => {
    if (!authData?.user?._id) {
      toast.error("User not found");
      return;
    }

    activateMutation.mutate(
      {
        id: authData.user._id,
        name,
        phone,
        email,
      },
      {
        onSuccess: (res) => {
          setUser(res.data.user);

          localStorage.setItem(
            "user",
            JSON.stringify(res.data.user)
          );

          setShowModal(false);
          toast.success("Account created");
        },
        onError: () => toast.error("Activation failed"),
      }
    );
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("user");

    setUser(null);
    setStep(1);
    setEmail("");
    setHash("");
    setAuthData(null);

    toast.success("Logged out");
  };

  return (
    <AuthContext.Provider
      value={{
        step,
        setStep,
        showModal,
        toggleModal,
        email,
        setEmail,
        hash,
        user,
        authData,
        sendOtpRequest,
        verifyOtpRequest,
        activateUserRequest,
        demoLoginRequest,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
