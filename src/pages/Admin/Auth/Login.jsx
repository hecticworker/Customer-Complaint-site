import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InputField from "../../../components/InputField";
import Button from "../../../components/Button";
import { adminLogin } from "../../../services/api/AdminService";
import { adminLoginSchema } from "../../../validations/adminSchema";

function AdminLogin() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(adminLoginSchema),
    });

    const onSubmit = async (formData) => {
        setMessage("");

        try {
            const { data } = await adminLogin(formData);

            if (!data.isSuccesed)
                return setMessage(data.message || "Invalid email or password.");

            localStorage.setItem("adminToken", data.token);
            localStorage.setItem("adminEmail", formData.email);

            navigate("/admin-dashboard");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data?.messages?.[0] ||
                "Invalid email or password."
            );
        }
    };

    return (
        <>
            <div className="mt-8 w-full max-w-xl rounded-xl bg-[#0f1021] p-9 shadow-[0_0_15px_rgba(0,191,255,.4)]">

                <h2 className="mb-2 text-3xl font-bold text-white">
                    Admin Login
                </h2>

                <p className="mb-6 text-sm text-slate-400">
                    Login to access the Admin Dashboard.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                    <InputField
                        id="email"
                        label="Email Address"
                        type="email"
                        placeholder="admin@organization.com"
                        register={register}
                        error={errors.email?.message}
                        required
                    />

                    <InputField
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        register={register}
                        error={errors.password?.message}
                        required
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        className="w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Logging in..." : "LOGIN →"}
                    </Button>

                </form>

                {message && (
                    <p className="mt-5 text-center text-sm text-red-500">
                        {message}
                    </p>
                )}

                <p className="mt-8 text-center text-sm text-slate-300">
                    New Admin?
                    <Link
                        to="/admin-register"
                        className="ml-2 text-cyan-400 hover:underline"
                    >
                        Register
                    </Link>
                </p>

            </div>
        </>
    );
}

export default AdminLogin;