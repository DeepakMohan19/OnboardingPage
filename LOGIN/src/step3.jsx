import { useState } from "react";
import Availability from "./Availability";
import { useOutletContext } from "react-router-dom";

export default function Step3() {
  const { nextStep, formData, setFormData } = useOutletContext();
  const [availability, setAvailability] = useState({});

  const handleNext = () => {
    setFormData({
      ...formData,
      step3: {
        availability,
      },
    });
    nextStep();
  };

  return (
    <>
      <h4 style={{ textAlign: "center", marginTop: "2%" }}>
        Set Your Availability
      </h4>

      <div className="schedule-container">
        {[
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ].map((day) => (
          <Availability
            key={day}
            day={day}
            availability={availability}
            setAvailability={setAvailability}
          />
        ))}
      </div>

      <button
        style={{
          width: "90%",
          marginLeft: "5%",
          padding: "9px",
          background: "#000000",
          color: "#ffffff",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "7%",
        }}
        onClick={handleNext}
      >
        Next
      </button>
    </>
  );
}
