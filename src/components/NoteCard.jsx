import { Bookmark, Download, FileText } from "lucide-react";

export default function NoteCard({ note, onBookmark, onDownload, isBookmarked }) {
  return (
    <article className="rounded-xl border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow dark:bg-slate-900">
      <h3 className="mb-1 text-base font-semibold text-slate-900 dark:text-white">{note.title}</h3>
      <p className="mb-3 text-sm text-slate-500">{note.subject} · {note.grade}</p>
      <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{note.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>By {note.uploader?.name || "Unknown"}</span>
        <span>{note.downloadsCount || 0} downloads</span>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={() => onDownload(note)} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm text-white dark:bg-slate-100 dark:text-slate-900">
          <Download size={14} /> Download
        </button>
        <button onClick={() => onBookmark(note._id)} className="rounded-lg border px-3 py-2">
          <Bookmark size={16} className={isBookmarked ? "fill-current" : ""} />
        </button>
      </div>
      {note.fileType?.includes("pdf") && (
        <a className="mt-3 inline-flex items-center gap-2 text-sm text-blue-600" href={note.fileUrl} target="_blank" rel="noreferrer">
          <FileText size={14} /> Preview PDF
        </a>
      )}
    </article>
  );
}
