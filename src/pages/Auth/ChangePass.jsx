import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InputField from "../../components/InputField";
import Button from "../../components/Button.jsx";
import { changePassword } from "../../services/api/PassService";
import { changePasswordSchema } from "../../validations/authSchema";
import { useState } from "react";

export default function ChangePass() {
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(changePasswordSchema) });

  const fields = [
    {
      id: "email",
      type: "email",
      placeholder: "name@organization.com",
      autoComplete: "email",
    },
    {
      id: "oldPassword",
      type: "password",
      placeholder: "Enter Previous Password",
      autoComplete: "current-password",
    },
    {
      id: "newPassword",
      type: "password",
      placeholder: "Enter New Password",
      autoComplete: "new-password",
    },
    {
      id: "confirmPassword",
      type: "password",
      placeholder: "Confirm Password",
      autoComplete: "new-password",
    },
  ];

  const onSubmit = async ({
    email,
    oldPassword,
    newPassword,
    confirmPassword,
  }) => {
    try {
      const { data } = await changePassword({
        email,
        password: oldPassword,
        newPassword,
        confirmPassword,
      });
      console.log(data.message)
      if (!data.isSuccesed) {
        setMsg(data.message || "Password could not be changed.");
        return;
      }

      setSuccess(true);
      setMsg("Password changed successfully!");;
      console.log("Password changed successfully!");
      navigate("/login");
    } catch (err) {
      setSuccess(false);
      setMsg(data.message);
    }
  };

  return (
    <>
      <div className="w-full max-w-xl rounded-xl bg-[#0f1021] p-9 shadow-[0_0_20px_rgba(0,191,255,.35)]">

        <h2 className="mb-6 text-3xl font-bold text-white">
          Change Password
        </h2>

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

          <Button type="submit" >
            Change Password →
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