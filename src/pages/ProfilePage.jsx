import { useEffect, useState } from "react";
import api from "../lib/api";
import { useAuth } from "../state/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    api.get("/notes/bookmarks/list").then(({ data }) => setBookmarks(data.notes || []));
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border bg-white p-5 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Profile</h2>
        <p className="mt-2 text-sm">Name: {user?.name}</p>
        <p className="text-sm">Email: {user?.email}</p>
        <p className="text-sm">Role: {user?.role}</p>
      </section>
      <section>
        <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Bookmarked notes</h3>
        <div className="space-y-2">
          {bookmarks.map((note) => (
            <div key={note._id} className="rounded-lg border bg-white p-3 dark:bg-slate-900">
              <p className="font-medium">{note.title}</p>
              <p className="text-sm text-slate-500">{note.subject} · {note.grade}</p>
            </div>
          ))}
          {!bookmarks.length && <p className="text-sm text-slate-500">No bookmarks yet.</p>}
        </div>
      </section>
    </div>
  );
}
