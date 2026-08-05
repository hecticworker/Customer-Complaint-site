import { useEffect, useState } from "react";
import StatCard from "./components/Dashboard/StatCard";
import ChartCard from "./components/Dashboard/ChartCard";
import { getAllTickets } from "../../services/api/AdminService";

export default function AdminDashboard() {
  const adminName =
    localStorage.getItem("adminName") || "Administrator";

  const [tickets, setTickets] = useState([]);
  const [graphData, setGraphData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      const { data } = await getAllTickets();

      const list = data.data || data;

      setTickets(list);
      setGraphData(createGraph(list));
    } catch {
      setError("Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  }

  function createGraph(list) {
    const history = {};

    list.forEach(({ createdAt, status }) => {
      const month = new Date(createdAt).toLocaleString(
        "default",
        {
          month: "short",
        }
      );

      history[month] ??= {
        month,
        total: 0,
        closed: 0,
      };

      history[month].total++;

      if (
        status?.toLowerCase() === "closed"
      ) {
        history[month].closed++;
      }
    });

    return Object.values(history);
  }

  const total = tickets.length;

  const closed = tickets.filter(
    (t) => t.status?.toLowerCase() === "closed"
  ).length;

  const stats = [
    {
      title: "Total Tickets",
      value: total,
      color: "from-blue-600 to-blue-800",
    },
    {
      title: "Closed Tickets",
      value: closed,
      color: "from-green-600 to-green-800",
    },
    {
      title: "Active Tickets",
      value: total - closed,
      color: "from-orange-500 to-orange-700",
    },
  ];

  return (
    <>
      {/* <AdminNavbar /> */}

      <div className="min-h-screen bg-slate-900 p-8">

        <div className="mb-8 rounded-2xl border border-slate-700 bg-slate-800 p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-white">
            Welcome Back,{" "}
            <span className="text-cyan-400">
              {adminName}
            </span>
          </h1>

          <p className="mt-2 text-slate-400">
            Here's your complaint management overview.
          </p>
        </div>

        {loading && (
          <p className="text-center text-white">
            Loading Dashboard...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500 bg-red-500/20 p-2 rounded-3xl">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <div className="mb-8 grid gap-6 md:grid-cols-3">
              {stats.map((card) => (
                <StatCard
                  key={card.title}
                  {...card}
                />
              ))}
            </div>

            <ChartCard
              data={graphData}
            />
          </>
        )}
      </div>
    </>
  );
}