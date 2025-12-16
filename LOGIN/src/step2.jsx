import "./Styles/SecondStep.css";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

export default function Step2() {
  const [services, setServices] = useState([]);
  const { nextStep, formData, setFormData } = useOutletContext();

  const servicesList = [
    ["1-1 Mentorship", "1-1 Consultation", "Introduction Call", "Guidance"],
    ["Career Tips/Path", "Resume Review", "Certification Preparation"],
    ["Interview Preparation", "Mock Interview", "Doubt Session"],
  ];

  const onchangeServices = (value) => {
    setServices((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleNext = () => {
    if (services.length === 0) return;

    setFormData({
      ...formData,
      step2: {
        services,
      },
    });

    nextStep();
  };

  return (
    <>
      <h4 style={{ textAlign: "center", marginTop: "8px" }}>
        Let’s add some services
      </h4>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        We'll help you get set up based on your expertise
      </p>

      <h5 style={{ marginTop: "2rem" }}>My Services</h5>

      {servicesList.map((row, rowIndex) => (
        <div className="Services-row" key={rowIndex}>
          {row.map((item) => (
            <div
              key={item}
              className={
                services.includes(item)
                  ? "flexServices-size-change"
                  : "flexServices-size"
              }
              onClick={() => onchangeServices(item)}
            >
              {item}
            </div>
          ))}
        </div>
      ))}

      <button className="next-btn2" onClick={handleNext}>
        Next
      </button>
    </>
  );
}
