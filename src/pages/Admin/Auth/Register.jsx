import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InputField from "../../../components/InputField";
import Button from "../../../components/Button";

import { adminRegister } from "../../../services/api/AdminService";
import { adminRegisterSchema } from "../../../validations/adminSchema";

const fields = [
  {
    id: "firstName",
    label: "First Name",
    placeholder: "John",
  },
  {
    id: "lastName",
    label: "Last Name",
    placeholder: "Doe",
  },
  {
    id: "email",
    type: "email",
    label: "Email Address",
    placeholder: "admin@organization.com",
  },
  {
    id: "phoneNumber",
    type: "tel",
    label: "Phone Number",
    placeholder: "9876543210",
  },
  {
    id: "password",
    type: "password",
    label: "Password",
    placeholder: "Enter Password",
  },
];

function AdminRegister() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminRegisterSchema),
    defaultValues: Object.fromEntries(
      fields.map(({ id }) => [id, ""])
    ),
  });

  const saveAdmin = (email, token) => {
    localStorage.setItem("AdminEmail", email);
    localStorage.setItem("AdminToken", token);
  };

  const onSubmit = async (data) => {
    setMessage("");

    try {
      const { data: response } = await adminRegister({
        ...data,
        phoneNumber: Number(data.phoneNumber),
      });

      if (!response.isSuccesed) {
        return setMessage(
          response.message || "Registration failed."
        );
      }

      saveAdmin(data.email, response.token);

      setMessage("Admin registered successfully!");

      setTimeout(() => navigate("/admin-login"), 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.messages?.[0] ||
          "Registration failed."
      );
    }
  };

  const success =
    message &&
    message.toLowerCase().includes("success");

  return (
    <>

      <div className="w-full max-w-xl rounded-xl bg-[#0f1021] p-9 shadow-[0_0_25px_rgba(59,210,252,.35)]">

        <h2 className="mb-2 text-3xl font-bold text-white">
          Admin Registration
        </h2>

        <p className="mb-8 text-slate-400">
          Create your administrator account to manage the system.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {fields.map((field) => (
            <InputField
              key={field.id}
              {...field}
              register={register}
              error={errors[field.id]?.message}
            />
          ))}

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Registering..."
              : "REGISTER ADMIN →"}
          </Button>
        </form>

        {message && (
          <p
            className={`mt-6 text-center text-sm font-medium ${
              success
                ? "text-green-500"
                : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}

        <div className="mt-8 border-t border-slate-700 pt-6 text-center text-slate-300">
          Already have an admin account?

          <Link
            to="/admin-login"
            className="ml-2 font-semibold text-cyan-400 hover:underline"
          >
            Login
          </Link>
        </div>

      </div>

    </>
  );
}

export default AdminRegister;