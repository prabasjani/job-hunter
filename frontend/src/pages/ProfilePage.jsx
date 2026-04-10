import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";
import { capitalizeWords } from "../utils/text";

const defaultApplicationTemplate = {
  name: "Default",
  subject: "Application for {{role}} at {{company}}",
  body: "Hi,\nI am {{username}} and I am applying for the {{role}} role at {{company}}.",
};

const defaultFollowUpTemplate = {
  subject: "Follow-up for {{role}} at {{company}}",
  body: "Hi,\nI wanted to follow up on my application for the {{role}} role at {{company}}.\n\nThanks,\n{{username}}",
};

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [resume, setResume] = useState(null);
  const [applicationTemplates, setApplicationTemplates] = useState([defaultApplicationTemplate]);
  const [followUpTemplate, setFollowUpTemplate] = useState(defaultFollowUpTemplate);

  useEffect(() => {
    api.get("/profile/me").then((res) => {
      setUser(res.data);
      const templates = (res.data.templates || []).length ? res.data.templates : [defaultApplicationTemplate];
      setApplicationTemplates(
        templates.map((t) => ({
          name: t.name || "Template",
          subject: t.subject || "",
          body: t.body || "",
        }))
      );
      setFollowUpTemplate({
        subject: res.data.followUpTemplate?.subject || defaultFollowUpTemplate.subject,
        body: res.data.followUpTemplate?.body || defaultFollowUpTemplate.body,
      });
    });
  }, []);

  if (!user) return <p>Loading profile...</p>;

  const save = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("username", user.username || "");
    fd.append("email", user.email || "");
    fd.append("roles", JSON.stringify(user.preferredRoles || []));
    fd.append("templates", JSON.stringify(applicationTemplates));
    fd.append("followUpTemplate", JSON.stringify(followUpTemplate));
    if (resume) fd.append("resume", resume);
    const { data } = await api.put("/profile/me", fd);
    setUser(data);
    toast.success("Profile updated");
  };

  return (
    <form onSubmit={save} className="space-y-5 rounded-2xl border border-slate-700/60 bg-slate-900/70 p-5">
      <h1 className="text-3xl font-semibold">Profile</h1>
      <p className="text-sm text-slate-400">Update your profile and write custom email templates without raw JSON.</p>
      <input className="input-ui" value={user.username || ""} onChange={(e) => setUser({ ...user, username: capitalizeWords(e.target.value) })} />
      <input className="input-ui" value={user.email || ""} onChange={(e) => setUser({ ...user, email: e.target.value })} />
      <input
        className="input-ui"
        value={(user.preferredRoles || []).join(",")}
        onChange={(e) =>
          setUser({
            ...user,
            preferredRoles: capitalizeWords(e.target.value)
              .split(",")
              .map((r) => r.trim()),
          })
        }
      />

      <div className="rounded-2xl border border-slate-700/60 bg-slate-950/40 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-indigo-200">Application Email Templates</p>
          <button
            type="button"
            className="rounded-lg border border-indigo-400/40 bg-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-indigo-100 hover:bg-indigo-500/30"
            onClick={() =>
              setApplicationTemplates((prev) => [
                ...prev,
                {
                  name: `Template ${prev.length + 1}`,
                  subject: defaultApplicationTemplate.subject,
                  body: defaultApplicationTemplate.body,
                },
              ])
            }
          >
            Add Template
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          Placeholders: <code>{"{{company}}"}</code>, <code>{"{{role}}"}</code>, <code>{"{{username}}"}</code>
        </p>
        <div className="mt-3 space-y-4">
          {applicationTemplates.map((template, index) => (
            <div key={`${template.name}-${index}`} className="rounded-xl border border-slate-700/50 bg-slate-900/50 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Template {index + 1}</p>
                {applicationTemplates.length > 1 && (
                  <button
                    type="button"
                    className="rounded-lg border border-rose-400/40 bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-100 hover:bg-rose-500/30"
                    onClick={() => setApplicationTemplates((prev) => prev.filter((_, i) => i !== index))}
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid gap-3">
                <input
                  className="input-ui"
                  placeholder="Template name"
                  value={template.name}
                  onChange={(e) =>
                    setApplicationTemplates((prev) => prev.map((item, i) => (i === index ? { ...item, name: capitalizeWords(e.target.value) } : item)))
                  }
                />
                <input
                  className="input-ui"
                  placeholder="Subject"
                  value={template.subject}
                  onChange={(e) => setApplicationTemplates((prev) => prev.map((item, i) => (i === index ? { ...item, subject: e.target.value } : item)))}
                />
                <textarea
                  className="input-ui min-h-36"
                  placeholder="Body"
                  value={template.body}
                  onChange={(e) => setApplicationTemplates((prev) => prev.map((item, i) => (i === index ? { ...item, body: e.target.value } : item)))}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-700/60 bg-slate-950/40 p-4">
        <p className="text-sm font-semibold text-indigo-200">Default Follow-up Email</p>
        <p className="mt-1 text-xs text-slate-400">
          Placeholders: <code>{"{{company}}"}</code>, <code>{"{{role}}"}</code>, <code>{"{{username}}"}</code>
        </p>
        <div className="mt-3 grid gap-3">
          <input
            className="input-ui"
            placeholder="Follow-up subject"
            value={followUpTemplate.subject}
            onChange={(e) => setFollowUpTemplate({ ...followUpTemplate, subject: e.target.value })}
          />
          <textarea
            className="input-ui min-h-32"
            placeholder="Follow-up body"
            value={followUpTemplate.body}
            onChange={(e) => setFollowUpTemplate({ ...followUpTemplate, body: e.target.value })}
          />
        </div>
      </div>

      <input type="file" className="input-ui" onChange={(e) => setResume(e.target.files?.[0])} />
      <button className="rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold hover:bg-indigo-500">Save</button>
    </form>
  );
};

export default ProfilePage;
