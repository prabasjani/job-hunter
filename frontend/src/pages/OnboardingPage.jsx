import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/client";
import { useAuth } from "../contexts/AuthContext";
import { capitalizeWords } from "../utils/text";

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({
    username: "",
    email: "",
    roles: "Frontend Developer",
    templates: JSON.stringify([{ name: "Default", subject: "Application for {{role}} at {{company}}", body: "Hi,\nI am {{username}} applying for {{role}} at {{company}}." }]),
    followUpTemplate: JSON.stringify({ subject: "Follow-up for {{role}} at {{company}}", body: "Hi,\nFollowing up for {{role}} at {{company}}.\nRegards,\n{{username}}" }),
  });
  const [resume, setResume] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    payload.append("username", form.username);
    payload.append("email", form.email);
    payload.append("roles", JSON.stringify(form.roles.split(",").map((r) => r.trim()).filter(Boolean)));
    payload.append("templates", form.templates);
    payload.append("followUpTemplate", form.followUpTemplate);
    if (resume) payload.append("resume", resume);
    const { data } = await api.put("/profile/onboarding", payload);
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
    toast.success("Onboarding completed");
    navigate("/dashboard");
  };

  return (
    <div className="mx-auto mt-6 max-w-4xl rounded-2xl border border-slate-700/60 bg-slate-900/80 p-7 text-slate-100 shadow-xl">
      <p className="text-xs uppercase tracking-[0.18em] text-indigo-300">First-time setup</p>
      <h2 className="mb-5 text-3xl font-semibold">Complete Your Onboarding</h2>
      <form onSubmit={submit} className="grid gap-4">
        <input className="input-ui" placeholder="Username" onChange={(e) => setForm({ ...form, username: capitalizeWords(e.target.value) })} />
        <input className="input-ui" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input-ui" placeholder="Roles (comma separated)" value={form.roles} onChange={(e) => setForm({ ...form, roles: capitalizeWords(e.target.value) })} />
        <div>
          <p className="mb-1 text-sm text-slate-300">Application Templates (JSON)</p>
          <textarea className="input-ui min-h-36" value={form.templates} onChange={(e) => setForm({ ...form, templates: e.target.value })} />
        </div>
        <div>
          <p className="mb-1 text-sm text-slate-300">Follow-up Template (JSON)</p>
          <textarea className="input-ui min-h-28" value={form.followUpTemplate} onChange={(e) => setForm({ ...form, followUpTemplate: e.target.value })} />
        </div>
        <input type="file" className="input-ui" onChange={(e) => setResume(e.target.files?.[0])} />
        <button className="rounded-xl bg-indigo-600 p-2.5 font-semibold transition hover:bg-indigo-500">Save Onboarding</button>
      </form>
    </div>
  );
};

export default OnboardingPage;
