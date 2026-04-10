import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/client";
import { capitalizeWords } from "../utils/text";

const emptyForm = { companyName: "", hrMobileNumber: "", hrEmail: "", role: "", templateId: "" };

const JobsPage = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    api.get("/profile/me").then((res) => {
      setProfile(res.data);
      setForm((prev) => ({ ...prev, templateId: res.data?.templates?.[0]?._id || "" }));
    });
  }, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post("/jobs", form);
    setForm({ ...emptyForm, templateId: profile?.templates?.[0]?._id || "" });
    toast.success("Application created");
    navigate("/applications");
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Apply for a Job</h1>
        <p className="text-slate-400">Use this form to create a new application and send your email automatically.</p>
      </div>
      <form onSubmit={create} className="grid gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4 md:grid-cols-2">
        {["companyName", "hrMobileNumber", "hrEmail", "role"].map((k) => (
          <input
            key={k}
            className="input-ui"
            placeholder={k}
            value={form[k]}
            onChange={(e) =>
              setForm({
                ...form,
                [k]: k === "companyName" || k === "role" ? capitalizeWords(e.target.value) : e.target.value,
              })
            }
          />
        ))}
        <select className="input-ui" value={form.templateId} onChange={(e) => setForm({ ...form, templateId: e.target.value })}>
          {(profile?.templates || []).map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>
        <button className="rounded-xl bg-indigo-600 p-2.5 font-semibold hover:bg-indigo-500">Submit Application</button>
      </form>
    </div>
  );
};

export default JobsPage;
