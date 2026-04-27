import { useEffect, useState } from "react";
import api from "../lib/api";

export default function DashboardPage() {
  const [myNotes, setMyNotes] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    Promise.all([api.get("/notes/my"), api.get("/notes/downloads/history")]).then(([notesRes, historyRes]) => {
      setMyNotes(notesRes.data.notes || []);
      setHistory(historyRes.data.history || []);
    });
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Your uploads</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {myNotes.map((note) => (
            <div key={note._id} className="rounded-xl border bg-white p-4 dark:bg-slate-900">
              <p className="font-medium">{note.title}</p>
              <p className="text-sm text-slate-500">{note.subject} · {note.grade} · {note.status}</p>
            </div>
          ))}
          {!myNotes.length && <p className="text-sm text-slate-500">No notes uploaded yet.</p>}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Download history</h2>
        <div className="mt-3 space-y-2">
          {history.slice(0, 8).map((entry) => (
            <div key={entry._id} className="rounded-lg border bg-white p-3 text-sm dark:bg-slate-900">
              {entry.note?.title || "Removed note"}
            </div>
          ))}
          {!history.length && <p className="text-sm text-slate-500">No downloads yet.</p>}
        </div>
      </section>
    </div>
  );
}
