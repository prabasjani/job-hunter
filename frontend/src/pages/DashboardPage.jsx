import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../contexts/AuthContext";

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const { user } = useAuth();

  const loadRecent = async () => {
    if (user?.role === "admin") {
      const { data } = await api.get("/admin/applications");
      setRecent((data || []).slice(0, 6));
      return;
    }
    const { data } = await api.get("/jobs", { params: { page: 1, limit: 6 } });
    setRecent(data.items || []);
  };

  useEffect(() => {
    api.get("/dashboard/stats").then((res) => setStats(res.data));
    loadRecent();
  }, [user?.role]);
  if (!stats) return <p>Loading stats...</p>;

  const statMeta = {
    total: { label: "Total Applications", color: "text-indigo-300" },
    noResponse: { label: "No Response", color: "text-amber-300" },
    interview: { label: "Interview", color: "text-cyan-300" },
    offer: { label: "Offers", color: "text-emerald-300" },
    rejected: { label: "Rejected", color: "text-rose-300" },
  };

  return (
    <div>
      <h1 className="mb-2 text-3xl font-semibold">Dashboard</h1>
      <p className="mb-6 text-slate-400">Track your application pipeline in one place.</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-slate-700/50 bg-slate-900/70 p-4">
            <p className={`text-xs font-medium uppercase tracking-[0.18em] ${statMeta[k]?.color || "text-slate-300"}`}>
              {statMeta[k]?.label || k}
            </p>
            <p className="mt-2 text-3xl font-bold">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-2xl border border-slate-700/50 bg-slate-900/70 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Last Created Applications</h2>
          <Link to="/applications" className="text-sm font-medium text-indigo-300 hover:text-indigo-200">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700/60 text-slate-400">
                <th className="px-2 py-2 font-medium">Company</th>
                <th className="px-2 py-2 font-medium">Role</th>
                <th className="px-2 py-2 font-medium">Status</th>
                <th className="px-2 py-2 font-medium">Email</th>
                <th className="px-2 py-2 font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((item) => (
                <tr key={item._id} className="border-b border-slate-800/60">
                  <td className="px-2 py-2 font-medium text-slate-200">{item.companyName}</td>
                  <td className="px-2 py-2 text-slate-300">{item.role}</td>
                  <td className="px-2 py-2 text-slate-300">{item.applicationStatus}</td>
                  <td className="px-2 py-2 text-slate-400">{item.hrEmail}</td>
                  <td className="px-2 py-2 text-slate-400">{new Date(item.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {!recent.length && (
                <tr>
                  <td className="px-2 py-3 text-slate-400" colSpan={5}>
                    No applications yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
