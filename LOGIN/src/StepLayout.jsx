import { Outlet, useLocation, useNavigate } from "react-router-dom";
import "./StepLayout.css";
import { useState, useEffect } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
export default function StepLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem("formData");
    return savedData
      ? JSON.parse(savedData)
      : {
          step1: {},
          step2: {},
          step3: {},
          step4: {},
        };
  });

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const stepMap = {
    "/steps": 1,
    "/steps/step2": 2,
    "/steps/step3": 3,
    "/steps/step4": 4,
  };

  const stepReverseMap = {
    1: "/steps",
    2: "/steps/step2",
    3: "/steps/step3",
    4: "/steps/step4",
  };
  const step = stepMap[location.pathname] || 1;
  const nextStep = () => {
    if (step < 4) {
      navigate(stepReverseMap[step + 1]);
    }
  };
  const prevStep = () => {
    if (step > 1) {
      navigate(stepReverseMap[step - 1]);
    }
  };
  return (
    <div className="container">
      <p className="Step">Step {step} of 4</p>

      <div className="stepper">
        <div className="progress" style={{ width: `${(step - 1) * 33.33}%` }} />
      </div>
      <Outlet context={{ nextStep, prevStep, formData, setFormData }} />

      <div className="button-container">
        {step > 1 && (
          <button onClick={prevStep} className="back-btn">
            <IoIosArrowBack /> Back
          </button>
        )}
        {step < 4 && (
          <button onClick={nextStep} className="skip-btn">
            Skip <IoIosArrowForward />
          </button>
        )}
      </div>
    </div>
  );
}
