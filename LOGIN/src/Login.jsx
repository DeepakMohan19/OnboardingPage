import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import "./Styles/Login.css";
import { useNavigate } from "react-router-dom";

const loginValidation = z.object({
  email: z.string().nonempty("Email is required").email("Enter a valid email"),

  password: z.string().min(8, "Password must be at least 8 characters"),
});

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginValidation),
  });

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    navigate("/steps");
  };

  return (
    <div className="body">
      <div className="Form">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3 Email">
            <label>Email address</label>
            <input
              type="email"
              placeholder="example@email.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="error" style={{ color: "red" }}>
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="mb-3 Password">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              {...register("password")}
            />
            {errors.password && (
              <p className="error" style={{ color: "red" }}>
                {errors.password.message}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary Sign-in">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
