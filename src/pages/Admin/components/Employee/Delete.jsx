import { useState } from "react";

import Button from "../../../../components/Button";
import { deleteEmployee } from "../../../../services/api/AdminService";

export default function Delete({
  employee,
  closeModal,
  refreshEmployees,
}) {
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);

    try {
      const { data } = await deleteEmployee(employee.id);

      setIsSuccess(true);
      setMessage(
        data?.message || "Employee deleted successfully!"
      );

      await refreshEmployees();

      setTimeout(closeModal, 700);
    } catch (err) {
      setIsSuccess(false);

      setMessage(
        err.response?.data?.message ||
        "Unable to delete employee."
      );
    } finally {
      setLoading(false);
    }
  };

  const details = [
    ["ID", employee.id],
    ["Name", `${employee.firstName} ${employee.lastName}`],
    ["Email", employee.email],
    ["Phone", employee.phoneNumber],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 ">
      <div className="my-8 w-full max-w-xl rounded-2xl bg-slate-900 p-8 shadow-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_15px_rgba(0,191,255,.4)]">

        <h2 className="text-2xl font-bold text-white">
          Delete Employee
        </h2>

        <p className="mt-3 text-slate-400">
          Are you sure you want to delete this employee?
        </p>

        <div className="mt-6 rounded-xl bg-slate-100 p-5">
          {details.map(([label, value]) => (
            <p
              key={label}
              className="mb-2 last:mb-0"
            >
              <span className="font-semibold">
                {label}:
              </span>{" "}
              {value}
            </p>
          ))}
        </div>

        {message && (
          <p
            className={`mt-5 rounded-lg p-3 text-sm ${isSuccess
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
              }`}
          >
            {message}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">

          <Button
            type="button" onClick={closeModal} disabled={loading}
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-500 hover:bg-red-600"
          >
            {loading ? "Deleting..." : "Delete"}
          </Button>

        </div>
      </div>
    </div>
  );
}