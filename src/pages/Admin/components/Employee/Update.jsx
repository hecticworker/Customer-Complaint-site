import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InputField from "../../../../components/InputField";
import Button from "../../../../components/Button";
import { updateEmployee } from "../../../../services/api/AdminService";
import { updateEmployeeSchema } from "../../../../validations/employeeSchema";

export default function Update({
  employee,
  closeModal,
  refreshEmployees,
}) {
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(updateEmployeeSchema),
    defaultValues: {
      id: "",
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      password: "",
    },
  });

  useEffect(() => {
    if (employee) {
      reset({
        id: employee.id,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        phoneNumber: employee.phoneNumber,
        password: "",
      });
    }
  }, [employee, reset]);

  const fields = [
    {
      id: "id",
      label: "Employee ID",
      type: "number",
      readOnly: true,
    },
    {
      id: "firstName",
      label: "First Name",
      placeholder: "John",
      autoComplete: "given-name",
    },
    {
      id: "lastName",
      label: "Last Name",
      placeholder: "Doe",
      autoComplete: "family-name",
    },
    {
      id: "email",
      label: "Email Address",
      type: "email",
      placeholder: "john@gmail.com",
      autoComplete: "email",
    },
    {
      id: "phoneNumber",
      label: "Phone Number",
      type: "tel",
      placeholder: "9876543210",
      autoComplete: "tel",
    },
    {
      id: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter New Password",
      autoComplete: "new-password",
    },
  ];

  const onSubmit = async (formData) => {
    console.log("in update")
    try {
      const { data } = await updateEmployee(Number(formData.id), {
        id: Number(formData.id),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: Number(formData.phoneNumber),
        password: formData.password,
      });

      setIsSuccess(true);
      setMessage(
        data?.message || "Employee updated successfully!"
      );

      setTimeout(() => {
        refreshEmployees();
        closeModal();
      }, 700);
    } catch (err) {
      setIsSuccess(false);
      setMessage(
        err.response?.data?.message ||
        "Unable to update employee."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 ">

      <div className="my-8 w-full max-w-xl rounded-2xl bg-slate-900 p-8 shadow-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_15px_rgba(0,191,255,.4)]">

        <h2 className="text-3xl font-bold text-white">
          Update Employee
        </h2>

        <p className="mt-2 text-slate-400">
          Update the employee details below.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {fields.map((field) => (
              <InputField
                key={field.id}
                {...field}
                register={register}
                error={errors[field.id]}
                required={field.id !== "id"}
              />
            ))}
          </div>

          {message && (
            <p
              className={`rounded-lg p-3 text-sm ${isSuccess
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
                }`}
            >
              {message}
            </p>
          )}

          <div className="flex justify-end gap-3">

            <Button
              type="button"
              onClick={closeModal}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : "Save Changes"}
            </Button>

          </div>
        </form>

      </div>
    </div>
  );
}