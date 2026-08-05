import { useEffect, useState } from "react";

import SearchBar from "./components/SearchBar";
// import SelectField from "../../../components/SelectField";
import Table from "./components/Table";

import {
  getAllTickets,
  deleteTicket,
} from "../../services/api/AdminService";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const STATUS_OPTIONS = [
    { label: "Status", value: "All" },
    { label: "Active", value: "Active" },
    { label: "Closed", value: "Closed" },
  ];

  const PRIORITY_OPTIONS = [
    { label: "Priority", value: "All" },
    { label: "Critical", value: "Critical" },
    { label: "High", value: "High" },
    { label: "Medium", value: "Medium" },
    { label: "Low", value: "Low" },
  ];

  const DATE_OPTIONS = [
    { label: "Date & Time", value: "All" },
    { label: "Last 1 Hour", value: "1Hour" },
    { label: "Today", value: "Today" },
    { label: "Last 2 Days", value: "2Days" },
    { label: "Last Week", value: "Week" },
    { label: "Last Month", value: "Month" },
  ];

  const SORT_OPTIONS = [
    { label: "Sort By", value: "Newest" },
    { label: "Newest First", value: "Newest" },
    { label: "Oldest First", value: "Oldest" },
    { label: "Ascending (A-Z)", value: "TitleAZ" },
    { label: "Descending (Z-A)", value: "TitleZA" },
    { label: "Status", value: "Status" },
    { label: "Priority", value: "Priority" },
  ];

  const columns = [
    {
      key: "id",
      title: "ID",
    },
    {
      key: "title",
      title: "Title",
    },
    {
      key: "user",
      title: "User",
      render: (ticket) =>
        ticket.userName ||
        ticket.user?.userName ||
        "-",
    },
    {
      key: "status",
      title: "Status",
    },
    {
      key: "priority",
      title: "Priority",
      render: (ticket) =>
        ticket.priority || "-",
    },
  ];

  const actions = [
    {
      label: "Update",
      variant: "primary",
      onClick: fetchTickets,
    },
    {
      label: "Delete",
      variant: "danger",
      onClick: (ticket) => handleDelete(ticket.id),
    },
  ];

  async function fetchTickets() {
    try {
      setLoading(true);

      const response = await getAllTickets();

      const data =
        response.data.data || response.data;

      setTickets(data);
      setFilteredTickets(data);
      setError("");
    } catch {
      setError("Unable to load tickets.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    let filtered = [...tickets];

    const value = search.toLowerCase();

    filtered = filtered.filter(
      (ticket) =>
        ticket.id
          ?.toString()
          .includes(value) ||
        ticket.title
          ?.toLowerCase()
          .includes(value) ||
        ticket.status
          ?.toLowerCase()
          .includes(value) ||
        ticket.userName
          ?.toLowerCase()
          .includes(value)
    );

    if (statusFilter !== "All") {
      filtered = filtered.filter(
        (ticket) =>
          ticket.status === statusFilter
      );
    }

    if (priorityFilter !== "All") {
      filtered = filtered.filter(
        (ticket) =>
          ticket.priority === priorityFilter
      );
    }

    if (dateFilter !== "All") {
      const now = new Date();

      filtered = filtered.filter((ticket) => {
        const date = new Date(ticket.createdAt);

        switch (dateFilter) {
          case "1Hour":
            return now - date <= 3600000;

          case "Today":
            return (
              date.toDateString() ===
              now.toDateString()
            );

          case "2Days":
            return now - date <= 172800000;

          case "Week":
            return now - date <= 604800000;

          case "Month":
            return now - date <= 2592000000;

          default:
            return true;
        }
      });
    }

    switch (sortBy) {
      case "TitleAZ":
        filtered.sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        break;

      case "TitleZA":
        filtered.sort((a, b) =>
          b.title.localeCompare(a.title)
        );
        break;

      case "Status":
        filtered.sort((a, b) =>
          a.status.localeCompare(b.status)
        );
        break;

      case "Priority":
        filtered.sort((a, b) =>
          a.priority.localeCompare(b.priority)
        );
        break;

      case "Oldest":
        filtered.reverse();
        break;

      default:
        break;
    }

    setFilteredTickets(filtered);
  }, [
    tickets,
    search,
    statusFilter,
    priorityFilter,
    dateFilter,
    sortBy,
  ]);

  async function handleDelete(id) {
    if (
      !window.confirm(
        "Are you sure you want to delete this ticket?"
      )
    )
      return;

    try {
      await deleteTicket(id);
      fetchTickets();
    } catch {
      alert("Failed to delete ticket.");
    }
  }

  return (
    <>
      <div className="min-h-screen bg-slate-900 p-10">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Ticket Management
          </h1>

          <p className="mt-2 text-slate-400">
            View, update and manage support
            tickets.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 xl:flex-row">

          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search by ID, Title, Status or User..."
          />

          {/* <div className="flex flex-wrap gap-4">

            <SelectField
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              options={STATUS_OPTIONS}
            />

            <SelectField
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value)
              }
              options={PRIORITY_OPTIONS}
            />

            <SelectField
              value={dateFilter}
              onChange={(e) =>
                setDateFilter(e.target.value)
              }
              options={DATE_OPTIONS}
            />

            <SelectField
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
              options={SORT_OPTIONS}
            />

          </div> */}
        </div>

        {loading ? (
          <h2 className="py-20 text-center text-xl text-white">
            Loading...
          </h2>
        ) : error ? (
          <h2 className="py-20 text-center text-xl text-red-500">
            {error}
          </h2>
        ) : (
          <Table
            columns={columns}
            rows={filteredTickets}
            actions={actions}
            emptyMessage="No tickets found."
          />
        )}

      </div>
    </>
  );
}

export default Tickets;