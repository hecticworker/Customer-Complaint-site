import { useEffect, useMemo, useState } from "react";

import SearchBar from "./components/SearchBar";
import Table from "./components/Table";

import Delete from "./components/User/Delete";
import Details from "./components/User/Details";

import { viewUsers } from "../../services/api/AdminService";

function User() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [modal, setModal] = useState({
        type: null,
        user: null,
    });

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const { data } = await viewUsers();

            setUsers(data.data);
            setError("");
        } catch {
            setError("Unable to load users.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = useMemo(() => {
        const value = search.toLowerCase();

        return users.filter(
            (user) =>
                user.id?.toString().includes(value) ||
                user.firstName?.toLowerCase().includes(value) ||
                user.lastName?.toLowerCase().includes(value) ||
                user.email?.toLowerCase().includes(value)
        );
    }, [users, search]);

    const columns = [
        {
            key: "id",
            title: "ID",
        },
        {
            key: "name",
            title: "Name",
            render: (user) =>
                `${user.firstName} ${user.lastName}`,
        },
        {
            key: "email",
            title: "Email",
        },
        {
            key: "phoneNumber",
            title: "Phone",
        },
    ];

    const actions = [
        {
            icon: "🗑️",
            variant: "danger",
            onClick: (user) =>
                setModal({
                    type: "delete",
                    user,
                }),
        },
    ];

    return (
        <>
            <div className="min-h-screen bg-slate-900 p-10">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        User Management
                    </h1>

                    <p className="mt-2 text-slate-400">
                        View and search registered users.
                    </p>
                </div>

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    placeholder="Search by ID, Name or Email..."
                />

                {loading ? (
                    <h2 className="py-20 text-center text-xl text-white">
                        Loading...
                    </h2>
                ) : error ? (
                    <h2 className="mt-10 rounded-lg bg-red-500/10 py-4 text-center text-lg text-red-400">
                        {error}
                    </h2>
                ) : (
                    <Table
                        columns={columns}
                        rows={filteredUsers}
                        actions={actions}
                        emptyMessage="No users found."
                        onRowClick={(user) =>
                            setModal({
                                type: "details",
                                user,
                            })
                        }
                    />
                )}

                {modal.type === "delete" && (
          <Delete
            user={modal.user}
            closeModal={() =>
              setModal({
                type: null,
                user: null,
              })
            }
            refreshUsers={fetchUsers}
          />
        )}

                {modal.type === "details" && (
          <Details
            user={modal.user}
            closeModal={() =>
              setModal({
                type: null,
                user: null,
              })
            }
          />
        )}

            </div>
        </>
    );
}

export default User;