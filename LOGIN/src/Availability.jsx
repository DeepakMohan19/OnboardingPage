import React, { useState } from "react";
import "./Styles/Availability.css";

function Availability(props) {
  const { day, setAvailability } = props;

  const [isEnabled, setIsEnabled] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleToggle = () => {
    setIsEnabled((prev) => !prev);

    if (!isEnabled) {
      // ADD day availability
      setAvailability((prev) => ({
        ...prev,
        [day]: { startTime, endTime },
      }));
    } else {
      // REMOVE day availability
      setAvailability((prev) => {
        const newAvail = { ...prev };
        delete newAvail[day];
        return newAvail;
      });
    }
  };

  const handleStartChange = (e) => {
    const value = e.target.value;
    setStartTime(value);

    if (isEnabled) {
      setAvailability((prev) => ({
        ...prev,
        [day]: { startTime: value, endTime },
      }));
    }
  };

  const handleEndChange = (e) => {
    const value = e.target.value;
    setEndTime(value);

    if (isEnabled) {
      setAvailability((prev) => ({
        ...prev,
        [day]: { startTime, endTime: value },
      }));
    }
  };

  return (
    <div className="schedule-day">
      <div className="schedule-col schedule-col-left">
        <div className="form-check form-switch schedule-toggle">
          <input
            className="form-check-input"
            type="checkbox"
            id={`switch-${day}`}
            checked={isEnabled}
            onChange={handleToggle}
          />
        </div>
        <label className="schedule-day-label">{day}</label>
      </div>

      <div
        className={
          isEnabled
            ? "schedule-time schedule-col-center"
            : "schedule-time-hidden"
        }
      >
        <select className="schedule-start-select" onChange={handleStartChange}>
          <option value="">Start Time</option>
          <option>01:00 PM</option>
          <option>02:00 PM</option>
          <option>03:00 PM</option>
          <option>04:00 PM</option>
          <option>05:00 PM</option>
          <option>06:00 PM</option>
          <option>07:00 PM</option>
          <option>08:00 PM</option>
          <option>09:00 PM</option>
          <option>10:00 PM</option>
          <option>11:00 PM</option>
          <option>12:00 AM</option>
        </select>

        <select className="schedule-end-select" onChange={handleEndChange}>
          <option value="">End Time</option>
          <option>01:00 PM</option>
          <option>02:00 PM</option>
          <option>03:00 PM</option>
          <option>04:00 PM</option>
          <option>05:00 PM</option>
          <option>06:00 PM</option>
          <option>07:00 PM</option>
          <option>08:00 PM</option>
          <option>09:00 PM</option>
          <option>10:00 PM</option>
          <option>11:00 PM</option>
          <option>12:00 AM</option>
        </select>
      </div>

      <div className="schedule-col schedule-col-right">
        {isEnabled && (
          <button className="schedule-remove-btn" onClick={handleToggle}>
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default Availability;
