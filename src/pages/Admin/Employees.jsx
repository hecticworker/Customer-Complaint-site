import { useEffect, useMemo, useState } from "react";

import SearchBar from "./components/SearchBar";
import Button from "../../components/Button";
import Add from "./components/Employee/Add";
import Update from "./components/Employee/Update";
import Delete from "./components/Employee/Delete";
import Table from "./components/Table";

import { viewEmployee } from "../../services/api/AdminService";

const SORT_OPTIONS = [
    { value: "", label: "Sort By" },
    { value: "id", label: "ID" },
    { value: "name", label: "Name" },
    { value: "phone", label: "Phone" },
];

const ORDER_OPTIONS = [
    { value: "asc", label: "Ascending" },
    { value: "desc", label: "Descending" },
];

const columns = [
    { key: "id", title: "ID", },
    { key: "name", title: "Name", render: (e) => `${e.firstName} ${e.lastName}`, },
    { key: "email", title: "Email", },
    { key: "phoneNumber", title: "Phone", },
];

export default function Employees() {
    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    const [modal, setModal] = useState({
        type: null,
        employee: null,
    });
    const onEdit = (employee) => {
        console.log("EDIT", employee);
        setModal({ type: "edit", employee });
    };

    const onDelete = (employee) => {
        console.log("DELETE", employee);
        setModal({ type: "delete", employee });
    };

    const actions = [
        {
            icon: "✏️",
            variant: "success",
            onClick: (employee) => {
                console.log("INLINE EDIT", employee);
                setModal({ type: "edit", employee });
            },
        },
        {
            icon: "🗑️",
            variant: "danger",
            onClick: (employee) => {
                console.log("INLINE DELETE", employee);
                setModal({ type: "delete", employee });
            },
        },
    ];

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const { data } = await viewEmployee();
            setEmployees(data.data || []);
        } catch {
            setError("Unable to load employees.");
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () =>
        setModal({ type: null, employee: null });

    const refreshEmployees = () => {
        fetchEmployees();
        closeModal();
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const keyword = search.toLowerCase();
    const filteredEmployees = useMemo(() => {
        let filtered = employees.filter(({ firstName, lastName, email, id }) =>
            [firstName, lastName, email, id?.toString()]
                .some(value => String(value ?? "").toLowerCase().includes(keyword))
        );

        if (sortBy) {
            filtered.sort((a, b) => {
                const getValue = (e) => ({
                    id: e.id,
                    name: `${e.firstName} ${e.lastName}`.toLowerCase(),
                    phone: e.phoneNumber,
                })[sortBy];

                return sortOrder === "asc"
                    ? getValue(a) > getValue(b) ? 1 : -1
                    : getValue(a) < getValue(b) ? 1 : -1;
            });
        }

        return filtered;
    }, [employees, search, sortBy, sortOrder]);

    return (
        <div className="min-h-screen bg-slate-900 p-10">

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-white">
                    Employee Management
                </h1>

                <p className="mt-2 text-slate-400">
                    View, search, add, update and delete employees.
                </p>
            </div>

            <div className="mb-8 flex flex-col gap-4 xl:flex-row">

                <div className="2xl:w-4xl">
                    <SearchBar
                        search={search}
                        setSearch={setSearch}
                    />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="rounded-lg border bg-white px-6 py-3 outline-none transition focus:border-blue-600"
                    >
                        {SORT_OPTIONS.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="rounded-lg border bg-white px-6 py-3 outline-none transition focus:border-blue-600"
                    >
                        {ORDER_OPTIONS.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={() => setModal({ type: "add", employee: null })}
                        className="rounded-lg bg-cyan-400 px-8 py-3 font-semibold  text-white hover:-translate-y-0.5 hover:bg-cyan-500 "
                    >
                        + Add Employee
                    </button>

                </div>

            </div>

            {loading ? (
                <h2 className="py-10 text-center text-xl text-white">
                    Loading...
                </h2>
            ) : error ? (
                <h2 className="py-10 text-center text-xl text-red-500">
                    {error}
                </h2>
            ) : (
                <>
                    {/* Table goes here */}

                    <Table
                        columns={columns}
                        rows={filteredEmployees}
                        actions={actions}
                        emptyMessage="No employees found."
                    />
                </>
            )}

            {modal.type === "add" && (
                <Add
                    closeModal={closeModal}
                    refreshEmployees={refreshEmployees}
                />
            )}

            {modal.type === "edit" && (
                <Update
                    employee={modal.employee}
                    closeModal={closeModal}
                    refreshEmployees={refreshEmployees}
                />
            )}

            {modal.type === "delete" && (
                <Delete
                    employee={modal.employee}
                    closeModal={closeModal}
                    refreshEmployees={refreshEmployees}
                />
            )}

        </div>
    );
}