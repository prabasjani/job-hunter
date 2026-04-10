import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/client";
import { useAuth } from "../contexts/AuthContext";

const Form = ({ type = "login" }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const path = type === "login" ? "/auth/login" : "/auth/register";
      const { data } = await api.post(path, form);
      login(data);
      toast.success(`${type} success`);
      navigate(data.user.onboardingCompleted ? "/dashboard" : "/onboarding");
    } catch (error) {
      const message = error?.response?.data?.message || `${type} failed`;
      toast.error(message);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center overflow-hidden px-4 py-6">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-7 text-slate-100 shadow-2xl shadow-indigo-500/10">
          <p className="mb-1 text-xs uppercase tracking-[0.2em] text-indigo-300">Job Hunter</p>
          <h1 className="mb-5 text-3xl font-semibold capitalize">{type}</h1>
          <form onSubmit={submit} className="space-y-4">
            <input className="input-ui" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input className="input-ui" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button className="w-full rounded-xl bg-indigo-600 p-2.5 font-semibold capitalize transition hover:bg-indigo-500">{type}</button>
          </form>
          <p className="mt-4 text-sm text-slate-400">
            {type === "login" ? "No account?" : "Already have account?"}{" "}
            <Link className="font-semibold text-indigo-300 hover:text-indigo-200" to={type === "login" ? "/register" : "/login"}>
              {type === "login" ? "Register" : "Login"}
            </Link>
          </p>
        </div>
        <footer className="mt-4 rounded-xl border border-slate-700/60 bg-slate-900/50 px-4 py-3 text-center">
          <p className="text-xs font-semibold text-slate-200">Job Hunter</p>
          <p className="mt-1 text-xs text-slate-400">Developed by PRABANJAN with Cursor AI</p>
          <p className="mt-1 text-[11px] text-slate-500">Smart job tracking with automated application and follow-up emails.</p>
        </footer>
      </div>
    </div>
  );
};

export const LoginPage = () => <Form type="login" />;
export const RegisterPage = () => <Form type="register" />;
