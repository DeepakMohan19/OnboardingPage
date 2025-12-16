import { useState } from "react";
import "./Styles/FirstStep.css";
import { useOutletContext } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const validationSchema1 = z.object({
  userName: z
    .string()
    .regex(/^([+]?[\s0-9]+)?(\d{10})$/, "Enter the userName "),
  socialLink: z
    .string()
    .nonempty("LinkedIn URL is required")
    .regex(
      /^https?:\/\/(www\.)?linkedin\.com\/in\/[a-zA-Z0-9-_%]+\/?$/,
      "Invalid LinkedIn profile link"
    ),
});
export default function Step1() {
  const [userName, setUserName] = useState("");
  const [socialLink, setSocialLink] = useState("");

  const [expertise, setExpertise] = useState("");

  const { nextStep, formData, setFormData } = useOutletContext();
  const onchangeExpertise = (value) => {
    setExpertise(value);
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validationSchema1),
  });

  const onSubmit = (data) => {
    setFormData({
      ...formData,
      step1: {
        ...data,
        expertise,
      },
    });
    nextStep();
  };
  const expertiseList = [
    ["Web-developer", "Cyber Security", "UI/UX"],
    ["Data Science", "Content Writing", "Career Counselling", "Data"],
    ["Health Care", "Finance", "Study Abroad", "Marketing", "Others"],
  ];

  return (
    <>
      <h3 style={{ textAlign: "center", marginTop: "5px" }}>Hello There !</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="name-id">
          <div className="User-Name">
            <label>User Name</label>
            <input
              type="text"
              className="Input-User"
              placeholder="User Name"
              value={userName}
              {...register("userName")}
              onChange={(e) => setUserName(e.target.value)}
            />
            {errors.userName && (
              <p className="error" style={{ color: "red" }}>
                {errors.userName.message}
              </p>
            )}
          </div>

          <div className="User-id">
            <label>Connect with your Social Account</label>
            <input
              type="text"
              className="Input-User"
              {...register("socialLink")}
              placeholder="https://linkedin.com/in/your-username/"
              value={socialLink}
              onChange={(e) => setSocialLink(e.target.value)}
            />
            {errors.socialLink && (
              <p className="error" style={{ color: "red" }}>
                {errors.socialLink.message}
              </p>
            )}
          </div>
        </div>

        <p
          style={{
            fontSize: "13px",
            marginBottom: "2px",
            marginLeft: "6%",
            color: "red",
          }}
        >
          {!expertise && " *Select Your Expertise"}
        </p>

        <div className="experience-container" style={{ marginLeft: "3%" }}>
          {expertiseList.map((row, index) => (
            <div className="experience-row" key={index}>
              {row.map((item) => (
                <div
                  key={item}
                  className={
                    expertise === item ? "flex-size-change" : "flex-size"
                  }
                  onClick={() => onchangeExpertise(item)}
                >
                  <div>{item}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <button className="next-btn" type="submit">
          Next
        </button>
      </form>
    </>
  );
}
