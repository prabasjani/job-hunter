import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const formatDate = (value) => (value ? new Date(value).toLocaleString() : "N/A");

const DetailField = ({ label, value }) => (
  <div className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-3">
    <p className="text-xs uppercase tracking-[0.1em] text-slate-500">{label}</p>
    <p className="mt-1 break-all text-sm text-slate-200">{value ?? "N/A"}</p>
  </div>
);

const AdminUserDetailPanel = ({ data, onClose }) => {
  const { user, applications = [] } = data || {};
  if (!user) return null;

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/80 p-5 shadow-lg shadow-indigo-500/5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-100">User details</h2>
          <p className="text-sm text-slate-400">Profile, templates, and applications for this account.</p>
        </div>
        <button type="button" className="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium hover:bg-slate-700" onClick={onClose}>
          Close
        </button>
      </div>

      <section className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-indigo-200">Account</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DetailField label="Username" value={user.username || "—"} />
          <DetailField label="Email" value={user.email} />
          <DetailField label="Role" value={user.role} />
          <DetailField label="Onboarding" value={user.onboardingCompleted ? "Completed" : "Pending"} />
          <DetailField label="Resume path" value={user.resumePath || "None"} />
          <DetailField label="Joined" value={formatDate(user.createdAt)} />
        </div>
        {user.preferredRoles?.length > 0 && (
          <div className="mt-3">
            <p className="mb-2 text-xs uppercase tracking-[0.1em] text-slate-500">Preferred roles</p>
            <div className="flex flex-wrap gap-2">
              {user.preferredRoles.map((r) => (
                <span key={r} className="rounded-full border border-slate-600 bg-slate-800 px-3 py-1 text-xs text-slate-300">
                  {r}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-indigo-200">Follow-up email template</h3>
        <div className="space-y-2 rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
          <DetailField label="Subject" value={user.followUpTemplate?.subject} />
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-slate-500">Body</p>
            <pre className="mt-2 max-h-40 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-slate-700/40 bg-slate-950/80 p-3 text-xs text-slate-300">
              {user.followUpTemplate?.body || "N/A"}
            </pre>
          </div>
        </div>
      </section>

      <section className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-indigo-200">Application email templates ({user.templates?.length || 0})</h3>
        {!user.templates?.length ? (
          <p className="text-sm text-slate-500">No templates saved.</p>
        ) : (
          <div className="space-y-3">
            {user.templates.map((t, i) => (
              <div key={t._id || i} className="rounded-xl border border-slate-700/50 bg-slate-950/50 p-4">
                <p className="font-medium text-slate-200">{t.name || `Template ${i + 1}`}</p>
                <p className="mt-1 text-xs text-slate-400">Subject: {t.subject}</p>
                <pre className="mt-2 max-h-32 overflow-y-auto whitespace-pre-wrap break-words text-xs text-slate-400">{t.body}</pre>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-3 text-sm font-semibold text-indigo-200">Job applications ({applications.length})</h3>
        {applications.length === 0 ? (
          <p className="text-sm text-slate-500">No applications yet.</p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-700/50">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-700/60 bg-slate-950/60 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-3 py-2 font-medium">Company</th>
                  <th className="px-3 py-2 font-medium">Role</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                  <th className="px-3 py-2 font-medium">HR email</th>
                  <th className="px-3 py-2 font-medium">Email sent</th>
                  <th className="px-3 py-2 font-medium">Follow-up</th>
                  <th className="px-3 py-2 font-medium">Created</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id} className="border-b border-slate-800/60 last:border-0">
                    <td className="px-3 py-2 font-medium text-slate-200">{app.companyName}</td>
                    <td className="px-3 py-2 text-slate-300">{app.role}</td>
                    <td className="px-3 py-2 text-slate-300">{app.applicationStatus}</td>
                    <td className="px-3 py-2 break-all text-slate-400">{app.hrEmail}</td>
                    <td className="px-3 py-2 text-slate-400">{app.applicationEmailSent ? "Yes" : "No"}</td>
                    <td className="px-3 py-2 text-slate-400">{app.followUpSent ? "Yes" : "Pending"}</td>
                    <td className="px-3 py-2 text-slate-500">{formatDate(app.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/admin/users");
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openDetail = async (id) => {
    try {
      setDetailLoading(true);
      const { data } = await api.get(`/admin/users/${id}`);
      setSelected(data);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to load user details");
      setSelected(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success("User deleted");
      if (selected?.user?._id === id) setSelected(null);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to delete user");
    }
  };

  if (loading) return <p className="text-slate-300">Loading users...</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Admin - Users</h1>
      {error && <p className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((u) => (
          <div
            key={u._id}
            className="flex h-full min-h-[140px] flex-col rounded-2xl border border-slate-700/50 bg-gradient-to-b from-slate-900/80 to-slate-950/60 p-4 shadow-sm"
          >
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <p className="truncate font-semibold text-slate-100">{u.username || "No name"}</p>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                    u.role === "admin" ? "border-indigo-400/40 bg-indigo-500/20 text-indigo-200" : "border-slate-600 bg-slate-800 text-slate-400"
                  }`}
                >
                  {u.role || "user"}
                </span>
              </div>
              <p className="break-all text-sm leading-relaxed text-slate-400">{u.email}</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-700/50 pt-4">
              <button
                type="button"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-600 bg-slate-800 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
                onClick={() => openDetail(u._id)}
              >
                Details
              </button>
              <button
                type="button"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-rose-400/35 bg-gradient-to-b from-rose-500/25 to-rose-600/20 text-sm font-semibold text-rose-100 transition hover:border-rose-300/50 hover:from-rose-500/35 hover:to-rose-600/30"
                onClick={() => remove(u._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {!users.length && !error && <p className="text-sm text-slate-400">No users found.</p>}
      </div>
      {detailLoading && <p className="text-sm text-slate-400">Loading user details...</p>}
      {selected && !detailLoading && <AdminUserDetailPanel data={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export const AdminApplicationsPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/admin/applications");
      setApps(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load applications");
      setApps([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const removeApplication = async (id) => {
    try {
      await api.delete(`/admin/applications/${id}`);
      toast.success("Application deleted");
      setApps((prev) => prev.filter((a) => a._id !== id));
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to delete application");
    }
  };

  if (loading) return <p className="text-slate-300">Loading applications...</p>;

  return (
    <div>
      <h1 className="mb-4 text-3xl font-semibold">Admin - Applications</h1>
      {error && <p className="mb-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
      <div className="space-y-2">
        {apps.map((a) => (
          <div key={a._id} className="grid gap-3 rounded-2xl border border-slate-700/50 bg-slate-900/70 p-4 md:grid-cols-[1fr_auto] md:items-center">
            <div className="min-w-0">
              <p className="font-semibold text-slate-100">
                {a.companyName} - {a.role} ({a.applicationStatus})
              </p>
              <p className="mt-1 break-all text-sm text-slate-400">Owner: {a.userId?.email || "N/A"}</p>
            </div>
            <div className="flex items-center md:justify-end">
              <button
                className="inline-flex h-9 min-w-44 items-center justify-center rounded-xl border border-rose-400/35 bg-gradient-to-b from-rose-500/20 to-rose-600/20 px-4 text-xs font-semibold tracking-wide text-rose-100 transition hover:border-rose-300/50 hover:from-rose-500/30 hover:to-rose-600/30"
                onClick={() => removeApplication(a._id)}
              >
                REMOVE APPLICATION
              </button>
            </div>
          </div>
        ))}
        {!apps.length && !error && <p className="text-sm text-slate-400">No applications found.</p>}
      </div>
    </div>
  );
};
