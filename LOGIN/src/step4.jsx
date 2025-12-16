import { useOutletContext, useNavigate } from "react-router-dom";
import "./Styles/FourthStep.css";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const validationSchema4 = z.object({
  whatsappNo: z
    .string()
    .regex(/^([+]?[\s0-9]+)?(\d{10})$/, "Enter valid WhatsApp number"),
  firstName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .regex(/^[A-Za-z\s]+$/, "Only letters allowed"),
  lastName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .regex(/^[A-Za-z\s]+$/, "Only letters allowed"),
});

export default function Step4() {
  const navigate = useNavigate();
  const { formData, setFormData } = useOutletContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validationSchema4),
  });

  const onSubmit = (data) => {
    setFormData({
      ...formData,
      step4: data,
    });

    navigate("/conformation");
  };

  return (
    <>
      <h3 className="title">Complete Your Profile</h3>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-container">
          <div className="form">
            <div className="row">
              <div className="field">
                {" "}
                <label>Country Code</label>{" "}
                <select onChange={(e) => setCountryCode(e.target.value)}>
                  {" "}
                  <option value="+91">+91 (India)</option>{" "}
                  <option value="+1">+1 (USA)</option>{" "}
                  <option value="+44">+44 (UK)</option>{" "}
                </select>{" "}
              </div>
              <div className="field large">
                <label>WhatsApp Number</label>
                <input
                  type="tel"
                  placeholder="Enter 10 digit number"
                  {...register("whatsappNo")}
                />
                {errors.whatsappNo && (
                  <p className="error" style={{ color: "red" }}>
                    {errors.whatsappNo.message}
                  </p>
                )}
              </div>
            </div>

            <div className="row">
              <div className="field">
                <label>First Name</label>
                <input
                  type="text"
                  placeholder="First Name"
                  {...register("firstName")}
                />
                {errors.firstName && (
                  <p className="error" style={{ color: "red" }}>
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="field">
                <label>Last Name</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  {...register("lastName")}
                />
                {errors.lastName && (
                  <p className="error" style={{ color: "red" }}>
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <button className="finish-btn" type="submit">
              Finish
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
