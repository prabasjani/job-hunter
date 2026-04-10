import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";

const formatDate = (value) => (value ? new Date(value).toLocaleString() : "N/A");
const toDisplayId = (prefix, value) => {
  if (!value) return "N/A";
  const raw = String(value).replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return `${prefix}-${raw.slice(-8)}`;
};

const Field = ({ label, value }) => (
  <div className="rounded-xl border border-slate-700/50 bg-slate-900/60 p-3">
    <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{label}</p>
    <p className="mt-1 break-all text-sm text-slate-100">{value || "N/A"}</p>
  </div>
);

const MailBox = ({ title, subject, body }) => (
  <section className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4">
    <h2 className="text-lg font-semibold">{title}</h2>
    <div className="mt-3 grid gap-3">
      <div className="rounded-xl border border-slate-700/50 bg-slate-900/60 p-3">
        <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Subject</p>
        <p className="mt-1 break-all text-sm text-slate-100">{subject || "N/A"}</p>
      </div>
      <div className="rounded-xl border border-slate-700/50 bg-slate-900/60 p-3">
        <p className="text-xs uppercase tracking-[0.12em] text-slate-400">Body</p>
        <pre className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-100">{body || "N/A"}</pre>
      </div>
    </div>
  </section>
);

const ApplicationInfoPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    api.get(`/jobs/${id}`).then((res) => setJob(res.data));
  }, [id]);

  if (!job) return <p className="text-slate-300">Loading application details...</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Application Info</h1>
          <p className="text-slate-400">
            {job.companyName} - {job.role}
          </p>
        </div>
        <Link to="/applications" className="rounded-xl border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium hover:bg-slate-700">
          Back to Application List
        </Link>
      </div>

      <section className="grid gap-3 md:grid-cols-2">
        <Field label="Company" value={job.companyName} />
        <Field label="Role / Position" value={job.role} />
        <Field label="HR Email" value={job.hrEmail} />
        <Field label="HR Mobile Number" value={job.hrMobileNumber} />
        <Field label="Application Status" value={job.applicationStatus} />
        <Field label="Template ID" value={toDisplayId("TPL", job.templateId)} />
      </section>

      <section className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4">
        <h2 className="text-lg font-semibold">Email & Follow-up Tracking</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Field label="Application Email Sent" value={job.applicationEmailSent ? "Yes" : "No"} />
          <Field label="Application Email Sent At" value={formatDate(job.applicationEmailSentAt)} />
          <Field label="Follow-up Sent" value={job.followUpSent ? "Yes" : "No"} />
          <Field label="Follow-up Sent At" value={formatDate(job.followUpSentAt)} />
        </div>
      </section>

      <MailBox title="Application Mail Content" subject={job.applicationEmailSubject} body={job.applicationEmailBody} />
      <MailBox title="Follow-up Mail Content" subject={job.followUpEmailSubject} body={job.followUpEmailBody} />

      <section className="rounded-2xl border border-slate-700/60 bg-slate-900/70 p-4">
        <h2 className="text-lg font-semibold">Timeline</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Field label="Created At" value={formatDate(job.createdAt)} />
          <Field label="Updated At" value={formatDate(job.updatedAt)} />
          <Field label="Application ID" value={toDisplayId("APP", job._id)} />
          <Field label="User ID" value={toDisplayId("USR", job.userId)} />
        </div>
      </section>
    </div>
  );
};

export default ApplicationInfoPage;
