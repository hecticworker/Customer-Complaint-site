import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button";

export default function SingleUserTicket() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const { user, ticket } = state;

  const userFields = [
    ["User ID", user.id],
    ["Name", `${user.firstName} ${user.lastName}`],
    ["Email", user.email],
    ["Phone", user.phoneNumber],
  ];

  const ticketFields = [
    ["Ticket ID", ticket.id],
    ["Ticket Title", ticket.title],
    ["Description", ticket.description],
    ["Priority", ticket.priority],
    ["Type", ticket.type],
    ["Source", ticket.source],
    ["Company ID", ticket.companyId],
    ["Attachment", ticket.file || "No attachment"],
  ];

  const renderCard = (title, fields) => (
    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-7 shadow-lg shadow-cyan-500/20">
      <h2 className="mb-6 border-b border-slate-600 pb-3 text-2xl font-semibold text-cyan-400">
        {title}
      </h2>

      <div className="space-y-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label}>
            <label className="mb-2 block text-sm font-semibold text-slate-400">
              {label}
            </label>

            <div className="break-words rounded-lg border border-slate-300 bg-white p-3 text-slate-900">
              {value || "-"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 p-8">

      <button
        onClick={() => navigate(-1)}
        className="p-3 text-slate-900 bg-slate-500 font-bold rounded-full "
      >
        ← Back
      </button>

      <h1 className="mb-10 text-center text-4xl font-bold text-cyan-400">
        Ticket Details
      </h1>

      <div className="grid gap-8 lg:grid-cols-2">
        {renderCard("User Information", userFields)}
        {renderCard("Ticket Information", ticketFields)}
      </div>

      {/* <div className="mt-8 flex justify-end gap-4">

        <Button
          variant="primary"
          type="button"
        >
          Edit Ticket
        </Button>

        <Button
          variant="danger"
          type="button"
        >
          Delete Ticket
        </Button>

      </div> */}

    </div>
  );
}