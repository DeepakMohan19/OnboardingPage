import { useEffect, useState } from "react";
import "./Styles/ConformPage.css";

export function ConformPage() {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  if (!formData) {
    return <p className="no-data">No data found</p>;
  }

  return (
    <div className="confirm-page">
      <h2 className="page-title">Thankyou For Your Confirmation</h2>

      {/* STEP 1 */}
      <div className="confirm-section">
        <h3 className="section-title">Profile Details</h3>
        <p>
          <b>User Name:</b> {formData.step1?.userName}
        </p>
        <p>
          <b>Expertise:</b> {formData.step1?.expertise}
        </p>
      </div>

      {/* STEP 2 */}
      <div className="confirm-section">
        <h3 className="section-title">Services</h3>
        <ul className="service-list">
          {formData.step2?.services?.map((service, index) => (
            <li key={index} className="service-item">
              {service}
            </li>
          ))}
        </ul>
      </div>

      {/* STEP 3 */}
      <div className="confirm-section">
        <h3 className="section-title">Availability</h3>
        {Object.keys(formData.step3?.availability || {}).map((day) => (
          <p key={day} className="availability-item">
            <b>{day}:</b> {formData.step3.availability[day].startTime} –{" "}
            {formData.step3.availability[day].endTime}
          </p>
        ))}
      </div>

      {/* STEP 4 */}
      <div className="confirm-section">
        <h3 className="section-title">Contact Details</h3>
        <p>
          <b>Country Code:</b> {formData.step4?.countryCode}
        </p>
        <p>
          <b>WhatsApp No:</b> {formData.step4?.whatsappNo}
        </p>
        <p>
          <b>Name:</b> {formData.step4?.firstName} {formData.step4?.lastName}
        </p>
      </div>
    </div>
  );
}
