import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import api from "../lib/api";

export default function BrowsePage() {
  const [filters, setFilters] = useState({ q: "", subject: "", grade: "", type: "", sortBy: "latest" });
  const [notes, setNotes] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = async (targetPage = page) => {
    const { data } = await api.get("/notes", { params: { ...filters, page: targetPage, limit: 9 } });
    setNotes(data.notes);
    setPages(data.pagination.pages);
    setPage(targetPage);
  };

  useEffect(() => {
    load(1);
    api.get("/notes/bookmarks/list").then(({ data }) => {
      setBookmarkedIds(new Set((data.notes || []).map((note) => note?._id)));
    }).catch(() => {});
  }, [filters.q, filters.subject, filters.grade, filters.type, filters.sortBy]);

  const toggleBookmark = async (noteId) => {
    const { data } = await api.post(`/notes/${noteId}/bookmark`);
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (data.bookmarked) next.add(noteId);
      else next.delete(noteId);
      return next;
    });
  };

  const handleDownload = async (note) => {
    const { data } = await api.post(`/notes/${note._id}/download`);
    window.open(data.fileUrl, "_blank");
    toast.success("Download started");
    load(page);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border bg-white p-4 dark:bg-slate-900 md:grid-cols-5">
        <input className="rounded-lg border px-3 py-2 md:col-span-2" placeholder="Search title/description" value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
        <input className="rounded-lg border px-3 py-2" placeholder="Subject" value={filters.subject} onChange={(e) => setFilters({ ...filters, subject: e.target.value })} />
        <input className="rounded-lg border px-3 py-2" placeholder="Class" value={filters.grade} onChange={(e) => setFilters({ ...filters, grade: e.target.value })} />
        <select className="rounded-lg border px-3 py-2" value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}>
          <option value="latest">Latest</option>
          <option value="downloads">Most downloaded</option>
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {notes.map((note) => (
          <NoteCard key={note._id} note={note} onBookmark={toggleBookmark} onDownload={handleDownload} isBookmarked={bookmarkedIds.has(note._id)} />
        ))}
      </div>
      <div className="flex items-center justify-center gap-3">
        <button className="rounded border px-3 py-1 disabled:opacity-50" disabled={page <= 1} onClick={() => load(page - 1)}>Prev</button>
        <span className="text-sm">Page {page} / {pages || 1}</span>
        <button className="rounded border px-3 py-1 disabled:opacity-50" disabled={page >= pages} onClick={() => load(page + 1)}>Next</button>
      </div>
    </div>
  );
}
