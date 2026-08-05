import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InputField from "../../../../components/InputField";
import Button from "../../../../components/Button";
import { addEmployee } from "../../../../services/api/AdminService";
import { addEmployeeSchema } from "../../../../validations/employeeSchema";

const fields = [
  {
    id: "id",
    label: "Employee ID",
    type: "number",
    placeholder: "101",
  },
  {
    id: "firstName",
    label: "First Name",
    type: "text",
    placeholder: "John",
  },
  {
    id: "lastName",
    label: "Last Name",
    type: "text",
    placeholder: "Doe",
  },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    placeholder: "john@gmail.com",
  },
  {
    id: "phoneNumber",
    label: "Phone Number",
    type: "tel",
    placeholder: "9876543210",
  },
  {
    id: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter Password",
  },
];

export default function Add({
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
    resolver: zodResolver(addEmployeeSchema),
    defaultValues: {
      id: "",
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      password: "",
    },
  });

  const onSubmit = async (employee) => {
    try {
      const { data } = await addEmployee({
        ...employee,
        id: +employee.id,
        phoneNumber: +employee.phoneNumber,
      });

      if (!data.isSuccesed) {
        setIsSuccess(false);
        setMessage(data.message || "Unable to add employee.");
        return;
      }

      setIsSuccess(true);
      setMessage(data.message || "Employee added successfully!");

      reset();

      setTimeout(() => {
        refreshEmployees();
        closeModal();
      }, 700);
    } catch (err) {
      setIsSuccess(false);
      setMessage(
        err.response?.data?.message || "Unable to add employee."
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 ">

      <div className="my-8 w-full max-w-xl rounded-2xl bg-slate-900 p-8 shadow-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_15px_rgba(0,191,255,.4)]">

        <h2 className="text-3xl font-bold text-white">
          Add Employee
        </h2>

        <p className="mt-2 text-slate-400">
          Fill in the employee details below.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <InputField
                key={field.id}
                {...field}
                register={register}
                error={errors[field.id]?.message}
                required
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
              type="button" onClick={closeModal}
            >
              Cancel
            </Button>
            <Button
              type="submit" disabled={isSubmitting}
            >
              {isSubmitting ? "Adding..." : "Add Employee"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}