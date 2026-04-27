import { useState } from "react";
import toast from "react-hot-toast";
import api from "../lib/api";

export default function UploadPage() {
  const [form, setForm] = useState({ title: "", subject: "", grade: "", description: "", file: null });
  const [progress, setProgress] = useState(0);

  const submit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => value && payload.append(key, value));
    try {
      await api.post("/notes", payload, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (evt) => setProgress(Math.round((evt.loaded / evt.total) * 100)),
      });
      toast.success("Note uploaded, waiting for admin approval");
      setForm({ title: "", subject: "", grade: "", description: "", file: null });
      setProgress(0);
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-4 rounded-2xl border bg-white p-6 shadow-sm dark:bg-slate-900">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Upload notes</h2>
      <input className="w-full rounded-lg border px-3 py-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <div className="grid gap-4 md:grid-cols-2">
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
        <input className="w-full rounded-lg border px-3 py-2" placeholder="Class / Grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} required />
      </div>
      <textarea className="w-full rounded-lg border px-3 py-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} />
      <input type="file" className="w-full rounded-lg border px-3 py-2" onChange={(e) => setForm({ ...form, file: e.target.files?.[0] || null })} required />
      {progress > 0 && (
        <div className="h-2 overflow-hidden rounded bg-slate-200 dark:bg-slate-700">
          <div className="h-full bg-slate-900 transition-all dark:bg-slate-100" style={{ width: `${progress}%` }} />
        </div>
      )}
      <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white dark:bg-slate-100 dark:text-slate-900">Upload</button>
    </form>
  );
}
