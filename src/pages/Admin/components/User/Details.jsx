import { useNavigate } from "react-router-dom";

import Table from "../Table";
import Button from "../../../../components/Button";

function Details({ user, closeModal }) {
    const navigate = useNavigate();

    if (!user) return null;

    const userInfo = [
        ["User ID", user.id],
        ["First Name", user.firstName],
        ["Last Name", user.lastName],
        ["Email", user.email],
        ["Phone Number", user.phoneNumber],
    ];

    const tickets = [
        {
            id: 101,
            title: "Unable to Login",
            description: "Unable to login after password reset.",
            priority: "High",
            type: "Technical",
            source: "Website",
            companyId: 10,
            file: "login-error.png",
            status: "Pending",
        },
        {
            id: 102,
            title: "Printer Not Working",
            description: "Printer not working.",
            priority: "Medium",
            type: "Hardware",
            source: "Office",
            companyId: 10,
            file: "",
            status: "Resolved",
        },
        {
            id: 103,
            title: "Internet Slow",
            description: "Internet speed is very slow.",
            priority: "High",
            type: "Network",
            source: "Website",
            companyId: 10,
            file: "",
            status: "In Progress",
        },
    ];

    const columns = [
        {
            key: "id",
            title: "Ticket ID",
        },
        {
            key: "title",
            title: "Title",
        },
        {
            key: "status",
            title: "Status",
            render: (ticket) => (
                <span
                    className={`font-semibold ${ticket.status === "Resolved"
                            ? "text-green-500"
                            : ticket.status === "Pending"
                                ? "text-yellow-500"
                                : "text-blue-500"
                        }`}
                >
                    {ticket.status}
                </span>
            ),
        },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-slate-50 p-8">

                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-3xl font-bold text-slate-900">
                        User Details
                    </h2>

                    <button
                        onClick={closeModal}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-300 text-xl transition hover:bg-slate-300"
                    >
                        ✕
                    </button>
                </div>

                <div className="mb-8 grid gap-5 md:grid-cols-2 rounded-xl bg-slate-900  p-6 shadow">

                    {userInfo.map(([label, value]) => (
                        <div key={label}>
                            <p className="mb-2 text-sm font-semibold text-slate-300/80">
                                {label}
                            </p>

                            <div className="rounded-lg border bg-slate-50 p-3 font-medium text-slate-900">
                                {value}
                            </div>
                        </div>
                    ))}

                </div>

                <div className="rounded-xl bg-slate-900 p-6 shadow">

                    <h3 className="mb-6 text-2xl font-semibold text-slate-50">
                        Submitted Tickets
                    </h3>

                    <Table
                        columns={columns}
                        rows={tickets}
                        emptyMessage="No Tickets Found"
                        onRowClick={(ticket) =>
                            navigate(`/admin/user-ticket/${ticket.id}`, {
                                state: {
                                    user,
                                    ticket,
                                },
                            })
                        }
                    />

                </div>

                <div className="mt-8 flex justify-end">
                    <Button
                        variant="primary"
                        onClick={closeModal}
                    >
                        Close
                    </Button>
                </div>

            </div>
        </div>
    );
}

export default Details;