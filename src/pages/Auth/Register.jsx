import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

import InputField from "../../components/InputField";
import Button from "../../components/Button";
import { register as registerUser } from "../../services/api/AuthService";
import { registerSchema } from "../../validations/authSchema";

export default function Register() {
  const navigate = useNavigate();

  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const fields = [
    {
      id: "fullName",
      placeholder: "John",
      autoComplete: "given-name",
    },
    {
      id: "lastName",
      placeholder: "Doe",
      autoComplete: "family-name",
    },
    {
      id: "email",
      type: "email",
      placeholder: "name@organization.com",
      autoComplete: "email",
    },
    {
      id: "mobileNumber",
      type: "tel",
      placeholder: "+91 9876543210",
      autoComplete: "tel",
    },
    {
      id: "password",
      type: "password",
      placeholder: "Enter Password",
      autoComplete: "new-password",
    },
  ];

  const onSubmit = async (user) => {
    console.log(user, "user")
    try {
      const { data } = await registerUser({
        firstName: user.fullName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: Number(user.phoneNumber),
        password: user.password,
      });

      if (!data.isSuccesed) {
        setSuccess(false);
        setMsg(data.message || "Registration failed.");
        return;
      }

      localStorage.setItem(
        "username",
        `${user.fullName} ${user.lastName}`
      );
      localStorage.setItem("email", user.email);

      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      setSuccess(true);
      setMsg("Registration successful!");

      navigate("/verify-otp", {
  state: {
    email: data.email,
    isRegisterOtp: true,
  },
});
    } catch (err) {
  console.log("Status:", err.response?.status);
  console.log("Data:", err.response?.data);
  console.log("Full Error:", err);

  setSuccess(false);

  setMsg(
    err.response?.data?.message ||
    err.response?.data?.title ||
    err.response?.data?.messages?.[0] ||
    err.response?.data?.errors?.[0] ||
    JSON.stringify(err.response?.data) ||
    "Registration failed."
  );
}
  };

  return (
    <>
      <div className="w-full max-w-xl rounded-xl bg-[#0f1021] p-9 shadow-[0_0_25px_rgba(59,210,252,.35)]">

        <h2 className="mb-2 text-3xl font-bold text-white">
          Create Account
        </h2>

        <p className="mb-6 text-sm text-gray-400">
          Register to access the Complaint Management System.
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

          <Button type="submit" className="mt-3">
            REGISTER →
          </Button>
        </form>

        {msg && (
          <div className="flex justify-center pt-6">
            <p
              className={`rounded-lg px-4 py-2 font-mono text-sm ${success
                  ? "bg-green-500/10 text-green-400"
                  : "bg-red-500/10 text-red-400"
                }`}
            >
              {msg}
            </p>
          </div>
        )}

        <p className="mt-5 text-center text-sm text-gray-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-400 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </>
  );
}