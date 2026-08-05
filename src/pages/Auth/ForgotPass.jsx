import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

import InputField from "../../components/InputField";
import Button from "../../components/Button.jsx";
import { forgotPassword } from "../../services/api/PassService";
import { forgotPasswordSchema } from "../../validations/authSchema";

export default function ForgotPass() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [msg, setMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async ({ email }) => {
    try {
      await forgotPassword({ email });
      localStorage.setItem("email", email);
      setSuccess(true);
      setMsg("OTP sent successfully!");
      navigate("/verify-otp", { state: { email, isRegisterOtp: false, from: "forgot-password" } });
    } catch (err) {
      setMsg(
        err.response?.data?.messages?.[0] ||
        "Something went wrong."
      );
    }
  };

  return (
    <>
      <div className="w-full max-w-md rounded-xl bg-[#0f1021] p-9 shadow-[0_0_20px_rgba(0,191,255,.35)]">

        <h2 className="mb-6 text-3xl font-bold text-white">
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <InputField
            id="email"
            type="email"
            placeholder="Enter your email"
            register={register}
            error={errors.email}
            required
            autoComplete="email"
          />

          <Button type="submit">
            Send OTP →
          </Button>
        </form>

        <div className="pt-6 flex justify-center">
          <p
            className={`pb-4 font-mono ${success ? "text-green-400" : "text-red-400"
              }`}
          >
            {msg}
          </p>
        </div>

        <div className="mt-6 flex justify-between text-sm">
          <Link to="/login" className="text-cyan-400 hover:underline">
            ← Back to Login
          </Link>

          <Link to="/reset-pass-otp" className="text-cyan-400 hover:underline">
            Reset Password
          </Link>
        </div>

      </div>
    </>
  );
}