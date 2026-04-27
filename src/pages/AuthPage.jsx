import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../lib/api";
import { useAuth } from "../state/AuthContext";

export default function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const endpoint = isSignup ? "/auth/register" : "/auth/login";
      const payload = isSignup ? form : { email: form.email, password: form.password };
      const { data } = await api.post(endpoint, payload);
      login(data);
      toast.success(isSignup ? "Account created" : "Welcome back");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-2xl border bg-white p-6 shadow-sm dark:bg-slate-900">
      <h2 className="mb-1 text-xl font-semibold text-slate-900 dark:text-white">{isSignup ? "Create account" : "Login"}</h2>
      <p className="mb-6 text-sm text-slate-500">Access your notes dashboard</p>
      <form onSubmit={onSubmit} className="space-y-4">
        {isSignup && <input className="w-full rounded-lg border px-3 py-2" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
        <input className="w-full rounded-lg border px-3 py-2" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="w-full rounded-lg border px-3 py-2" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {isSignup && (
          <select className="w-full rounded-lg border px-3 py-2" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        )}
        <button disabled={submitting} className="w-full rounded-lg bg-slate-900 px-3 py-2 text-white disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900">
          {submitting ? "Please wait..." : isSignup ? "Sign up" : "Login"}
        </button>
      </form>
    </div>
  );
}
