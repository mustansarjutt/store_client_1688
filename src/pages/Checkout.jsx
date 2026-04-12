import { useState } from "react";
import Step1Contact from "../components/checkout/Step1Contact";
import Step2Summary from "../components/checkout/Step2Summary";

export default function Checkout() {
  const [step, setStep] = useState(1);
  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    }
  }
  return (
    <div className="flex justify-center items-center p-4">
      {step === 1 && <Step1Contact onNext={handleNext} />}
      {step === 2 && <Step2Summary />}
    </div>
  );
}