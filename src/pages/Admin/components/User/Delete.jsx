import { useState } from "react";
import Button from "../../../../components/Button";
import { deleteUser } from "../../../../services/api/AdminService";

function Delete({
  user,
  closeModal,
  refreshUsers,
}) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      await deleteUser(user.id);

      setIsSuccess(true);
      setMessage("User deleted successfully!");

      await refreshUsers();

      setTimeout(() => {
        closeModal();
      }, 700);
    } catch (error) {
      setIsSuccess(false);
      setMessage(
        error.response?.data?.message ||
          "Unable to delete user."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="my-8 w-full max-w-xl rounded-2xl bg-slate-900 p-8 shadow-2xl max-h-[90vh] overflow-y-auto shadow-[0_0_15px_rgba(0,191,255,.4)]">

        <h2 className="mb-2 text-3xl font-bold text-white">
          Delete User
        </h2>

        <p className="mb-6 text-slate-500">
          Are you sure you want to delete this user?
        </p>

        <div className="space-y-3 rounded-xl border bg-slate-50 p-4">

          <p>
            <span className="font-semibold text-slate-700">
              ID:
            </span>{" "}
            {user.id}
          </p>

          <p>
            <span className="font-semibold text-slate-700">
              Name:
            </span>{" "}
            {user.firstName} {user.lastName}
          </p>

          <p className="break-all">
            <span className="font-semibold text-slate-700">
              Email:
            </span>{" "}
            {user.email}
          </p>

        </div>

        {message && (
          <div
            className={`mt-5 rounded-lg p-3 text-center font-medium ${
              isSuccess
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <div className="mt-8 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={closeModal}
            disabled={loading}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </Button>

        </div>

      </div>
    </div>
  );
}

export default Delete;