import { useState } from "react";
import { useForm } from "react-hook-form";
import { submitTicket } from "../../services/api/AdminService";
import Button from "../../components/Button";
import InputField from "../../components/InputField";

export default function SubmitComplaint() {
    const [file, setFile] = useState(null);
    const [Msg, setMsg] = useState("");

    const { register, handleSubmit, reset } = useForm();

    const inputs = [
        ["TicketTitle", "Title"],
        ["CompanyId", "Company ID", "number"],
    ];

    const selects = [
        {
            name: "ticketPriority",
            options: ["Critical", "High", "Medium", "Low"],
        },
        {
            name: "TicketType",
            options: [
                "TechnicalIssue",
                "SoftwareIssue",
                "HardwareIssue",
                "AccountIssue",
                "BillingIssue",
                "FeatureRequest",
                "ServiceRequest",
                "Complaint",
                "InstallationSupport",
                "GeneralInquiry",
                "MaintenanceRequest",
                "Other",
            ],
        },
        {
            name: "ticketSource",
            options: [
                "WebPortal",
                "MobileApp",
                "Email",
                "Phone",
                "WhatsApp",
            ],
        },
    ];

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            Object.entries(data).forEach(([k, v]) =>
                formData.append(k, v)
            );

            if (file) formData.append("File", file);

            await submitTicket(formData);

            setMsg("Ticket Submitted Successfully");
            reset();
            setFile(null);
        } catch {
            setMsg("Failed to submit ticket");
        }
    };

    return (
        <div className="flex items-center justify-center py-10">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-2xl  rounded-xl bg-[#0f1021] p-8 shadow-[0_0_20px_rgba(0,191,255,.35)] "
            >
                <h2 className="mb-6 text-center text-3xl font-bold text-cyan-400">
                    Submit Complaint
                </h2>

                {inputs.map(([id, placeholder, type = "text"]) => (
                    <InputField
                        key={id}
                        id={id}
                        type={type}
                        placeholder={placeholder}
                        register={register}
                    />
                ))}

                <InputField
                    id="TicketDescription"
                    type="textarea"
                    placeholder="Description"
                    register={register}
                />

                {selects.map(({ name, options }) => (
                    <InputField
                        key={name}
                        id={name}
                        type="select"
                        options={options}
                        register={register}
                    />
                ))}

                <InputField
                    id="File"
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <Button >
                    Submit →
                </Button>
                {Msg && (
                    <p className="mt-4 text-center text-cyan-400">
                        {Msg}
                    </p>
                )}
            </form>

        </div>
    );
}