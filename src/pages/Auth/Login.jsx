import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

import InputField from "../../components/InputField";
import Button from "../../components/Button";
import { login } from "../../services/api/AuthService";
import { loginSchema } from "../../validations/authSchema";

export default function Login() {
  const navigate = useNavigate();

  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const fields = [
    {
      id: "username",
      placeholder: "John Doe",
      autoComplete: "username",
    },
    {
      id: "email",
      type: "email",
      placeholder: "name@organization.com",
      autoComplete: "email",
    },
    {
      id: "password",
      type: "password",
      placeholder: "Enter your password",
      autoComplete: "current-password",
    },
  ];

  const onSubmit = async (user) => {
    try {
      const { data } = await login({
        email: user.email,
        password: user.password,
      });

      if (!data.isSuccesed) {
        setSuccess(false);
        setMsg(data.message || "Invalid email or password.");
        return;
      }

      ["token", "email", "username"].forEach((key) =>
        localStorage.setItem(
          key,
          {
            token: data.token,
            email: user.email,
            username: user.username,
          }[key]
        )
      );

      setSuccess(true);
      setMsg("Login successful!");

      navigate("/");
    } catch (err) {
  console.log("Status:", err.response?.status);
  console.log("Response Data:", err.response?.data);
  console.log("Headers:", err.response?.headers);
  console.log("Error:", err);

  setSuccess(false);
  setMsg("Registration failed.");
}
  };

  return (
    <>
      <div className="mt-8 w-full max-w-xl rounded-xl bg-[#0f1021] p-9 shadow-[0_0_15px_rgba(0,191,255,.4)]">

        <h2 className="mb-2 text-3xl font-bold text-white">
          Welcome Back!
        </h2>

        <p className="mb-6 text-sm text-gray-400">
          Access your dashboard to manage institutional cases.
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          {fields.map((field) => (
            <InputField
              key={field.id}
              {...field}
              register={register}
              error={errors[field.id]}
              required
            />
          ))}

          <Button type="submit">
            LOGIN →
          </Button>
        </form>

        {msg && (
          <div className="flex justify-center pt-6">
            <p
              className={`rounded-lg px-4 py-2 font-mono text-sm ${
                success
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {msg}
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-between text-sm">
          <Link
            to="/forgot-password"
            className="text-cyan-400 hover:underline"
          >
            Forgot Password?
          </Link>

          <span className="text-gray-300">
            New here?{" "}
            <Link
              to="/register"
              className="text-cyan-400 hover:underline"
            >
              Register
            </Link>
          </span>
        </div>

      </div>

      <p className="mt-10 text-xs text-gray-500">
        © 2024 RESOLVE SYSTEMS. SECURE CORPORATE ACCESS ONLY.
      </p>
    </>
  );
}