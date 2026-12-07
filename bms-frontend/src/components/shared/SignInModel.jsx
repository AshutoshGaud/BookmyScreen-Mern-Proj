
import React from "react";
import { IoClose } from "react-icons/io5";
import mainWhiteLogo from "../../assets/main-icon-white.png";
import { useAuth } from "../../context/AuthContext";

import StepEmail from "../auth/StepEmail";
import StepOtp from "../auth/StepOtp";
import StepAccountCreate from "../auth/StepAccountCreate";

const SignInModal = () => {
  const {
    step,
    setStep,
    showModal,
    toggleModal,
    demoLoginRequest,
  } = useAuth();

  const steps = {
    1: StepEmail,
    2: StepOtp,
    3: StepAccountCreate,
  };

  const StepComponent = steps[step];

  const onNext = () => {
    setStep(step + 1);
  };

  if (!showModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-[90%] h-[620px] max-w-xl bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-gray-800 to-[#f74565] text-white px-6 py-8 h-[260px] relative flex flex-col justify-center items-center">

          <IoClose
            onClick={toggleModal}
            className="absolute top-4 right-4 text-3xl cursor-pointer"
          />

          <img src={mainWhiteLogo} alt="logo" className="h-20 mb-2" />

          <p className="text-sm opacity-90">
            Where movies meet magic.
          </p>
        </div>

        {/* Step Content */}
        <div className="px-4 py-3 overflow-y-auto">
          {StepComponent && <StepComponent onNext={onNext} />}

          {step === 1 && (
            <div className="mt-4">
              <div className="flex items-center gap-3 my-4">
                <div className="h-px flex-1 bg-gray-300" />
                <span className="text-xs text-gray-500">OR</span>
                <div className="h-px flex-1 bg-gray-300" />
              </div>

              <button
                type="button"
                onClick={demoLoginRequest}
                className="w-full rounded-xl bg-gray-900 hover:bg-black text-white py-3 font-semibold transition"
              >
                Explore Demo
              </button>

              {/* <p className="text-center text-xs text-gray-500 mt-2">
                Explore movies without creating an account.
              </p> */}
              <p className="text-center text-xs text-gray-500 mt-3 leading-relaxed">
                No email or OTP required. Explore BookMyScreen instantly with our free demo.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default SignInModal;
