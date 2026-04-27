import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../lib/api";

export default function AdminPage() {
  const [pendingNotes, setPendingNotes] = useState([]);
  const [users, setUsers] = useState([]);

  const load = async () => {
    const [notesRes, usersRes] = await Promise.all([api.get("/admin/notes/pending"), api.get("/admin/users")]);
    setPendingNotes(notesRes.data.notes || []);
    setUsers(usersRes.data.users || []);
  };

  useEffect(() => { load(); }, []);

  const review = async (id, status) => {
    await api.patch(`/admin/notes/${id}/review`, { status });
    toast.success(`Note ${status}`);
    load();
  };

  const updateRole = async (id, role) => {
    await api.patch(`/admin/users/${id}/role`, { role });
    toast.success("User role updated");
    load();
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Pending notes</h2>
        <div className="mt-3 space-y-2">
          {pendingNotes.map((note) => (
            <div key={note._id} className="rounded-lg border bg-white p-3 dark:bg-slate-900">
              <p className="font-medium">{note.title}</p>
              <p className="text-sm text-slate-500">{note.uploader?.name} · {note.subject}</p>
              <div className="mt-2 flex gap-2">
                <button className="rounded bg-slate-900 px-3 py-1 text-xs text-white dark:bg-slate-100 dark:text-slate-900" onClick={() => review(note._id, "approved")}>Approve</button>
                <button className="rounded border px-3 py-1 text-xs" onClick={() => review(note._id, "rejected")}>Reject</button>
              </div>
            </div>
          ))}
          {!pendingNotes.length && <p className="text-sm text-slate-500">No pending notes.</p>}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Users</h2>
        <div className="mt-3 space-y-2">
          {users.map((usr) => (
            <div key={usr._id} className="flex items-center justify-between rounded-lg border bg-white p-3 dark:bg-slate-900">
              <p className="text-sm">{usr.name} ({usr.email})</p>
              <select className="rounded border px-2 py-1 text-sm" value={usr.role} onChange={(e) => updateRole(usr._id, e.target.value)}>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
