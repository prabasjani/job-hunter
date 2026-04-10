import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

const statusTone = {
  Applied: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
  "No Response": "bg-amber-500/20 text-amber-300 border-amber-400/30",
  Interview: "bg-violet-500/20 text-violet-300 border-violet-400/30",
  Offer: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
  Rejected: "bg-rose-500/20 text-rose-300 border-rose-400/30",
};

const JobListPage = () => {
  const [jobs, setJobs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [q, setQ] = useState("");

  const load = () =>
    api.get("/jobs", { params: { status: statusFilter || undefined, q: q || undefined } }).then((res) => setJobs(res.data.items));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, applicationStatus) => {
    await api.put(`/jobs/${id}`, { applicationStatus });
    load();
  };

  const removeJob = async (id) => {
    await api.delete(`/jobs/${id}`);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Application List</h1>
        <p className="text-slate-400">Review, filter, and manage all of your submitted applications.</p>
      </div>

      <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-3">
        <div className="grid items-end gap-3 md:grid-cols-[1.2fr_0.7fr_auto_auto]">
          <div>
            <p className="mb-1 text-xs uppercase tracking-[0.12em] text-slate-400">Search</p>
            <input className="input-ui" placeholder="Company or role" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-[0.12em] text-slate-400">Status</p>
            <select className="input-ui" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All statuses</option>
              {["Applied", "No Response", "Interview", "Offer", "Rejected"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <button className="h-11 rounded-xl border border-indigo-500/50 bg-indigo-500/20 px-4 font-semibold text-indigo-100 hover:bg-indigo-500/30" onClick={load}>
            Apply
          </button>
          <button
            className="h-11 rounded-xl border border-slate-600 bg-slate-800 px-4 font-medium hover:bg-slate-700"
            onClick={() => {
              setQ("");
              setStatusFilter("");
              api.get("/jobs").then((res) => setJobs(res.data.items));
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {jobs.map((job) => (
          <div
            key={job._id}
            className="rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-900/80 to-slate-950/60 p-4 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:border-indigo-400/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{job.companyName}</p>
                <p className="text-sm text-slate-300">{job.role}</p>
              </div>
              <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${statusTone[job.applicationStatus] || "border-slate-500/30 bg-slate-700/30 text-slate-200"}`}>
                {job.applicationStatus}
              </span>
            </div>
            <p className="mt-2 break-all text-sm text-slate-400">{job.hrEmail}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className={`rounded-full px-2 py-1 ${job.applicationEmailSent ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"}`}>
                Email: {job.applicationEmailSent ? "Sent" : "Failed"}
              </span>
              <span className={`rounded-full px-2 py-1 ${job.followUpSent ? "bg-indigo-500/20 text-indigo-300" : "bg-amber-500/20 text-amber-300"}`}>
                Follow-up: {job.followUpSent ? "Sent" : "Pending"}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_auto]">
              <select className="input-ui h-10 py-1.5 text-sm" value={job.applicationStatus} onChange={(e) => updateStatus(job._id, e.target.value)}>
                {["Applied", "No Response", "Interview", "Offer", "Rejected"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <Link
                to={`/applications/${job._id}`}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-4 text-sm font-semibold text-indigo-100 transition hover:bg-indigo-500/25"
              >
                View Details
              </Link>
              <button
                className="inline-flex h-10 items-center justify-center rounded-xl border border-rose-400/40 bg-rose-500/20 px-4 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/30"
                onClick={() => removeJob(job._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobListPage;
