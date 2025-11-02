import React, { useState } from "react";
import logo from "../assets/logoipsum-327.png";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
const Page = {
  Step1: 1,
  Step2: 2,
  Step3: 3,
};

function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(Page.Step1);
  const steps = {
    [Page.Step1]: Step1,
    [Page.Step2]: Step2,
    [Page.Step3]: Step3,
  };
  const Component = steps[currentStep];

  const FinalStep = Page.Step3;

  const buttonText = currentStep === FinalStep ? "Save" : "Continue";

  const handleStep = () => {
    if (currentStep === Page.Step1) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === Page.Step2) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log("submitted Data");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  console.log("current Step", currentStep);

  return (
    <>
      <div className="w-full h-screen bg-black ">
        <div className="flex container h-screen mx-auto justify-center items-center">
          <form className="w-[500px] h-[500px] flex flex-col border-2 border-neutral-500 rounded-2xl bg-[#1D1D1F] py-6 px-6 gap-6">
            <div className="flex flex-col items-center gap-2">
              <img src={logo} alt="logo-image" className="w-12 h-12 " />
              <h2 className="text-[#6e6e73]">
                Enter your details to create a account
              </h2>
            </div>
            <Component />
            <div className="mt-4 flex flex-col gap-4 bottom-0">
                {currentStep > Page.Step1 && (
              <button
                type="button"
                onClick={handleBack}
                className="w-full h-14 rounded-lg bg-transparent font-semibold text-white border"
              >
                Back
              </button>
            )}
            <button
              type="button"
              className="w-full h-14 rounded-lg bg-[#F06225] font-semibold text-white"
              onClick={handleStep}
            >
              {buttonText}
            </button>
            </div>
            
          </form>
        </div>
      </div>
    </>
  );
}

export default MultiStepForm;
