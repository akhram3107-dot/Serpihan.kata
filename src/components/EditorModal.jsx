import { useState } from "react";

export default function EditorModal({ open, rubrics, defaultAuthor, onClose, onCreate }) {
  const selectableRubrics = rubrics.filter((r) => r !== "Semua");
  const [rubric, setRubric] = useState(selectableRubrics[0] || "Puisi");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState(defaultAuthor || "");
  const [content, setContent] = useState("");

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const words = content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 180));
    const cleanText = content.trim();
    const excerpt =
      cleanText.length > 140 ? `${cleanText.slice(0, 140).trim()}...` : cleanText;

    onCreate({
      id: `sk-${Date.now()}`,
      rubric,
      title: title.trim(),
      excerpt,
      content: cleanText,
      author: author.trim() || defaultAuthor || "Anonim",
      date: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      readTime: `${minutes} mnt baca`,
      likes: 0,
      liked: false,
      bookmarked: false,
    });

    setTitle("");
    setContent("");
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border p-6 md:p-8"
        style={{
          borderColor: "var(--sk-border)",
          backgroundColor: "var(--sk-surface)",
        }}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-editorial text-2xl font-normal">
            Tulis Serpihan Baru
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border px-2.5 py-1 text-xs"
            style={{ borderColor: "var(--sk-border)" }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium">Rubrik</label>
              <select
                value={rubric}
                onChange={(e) => setRubric(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-surface-elevated)",
                }}
              >
                {selectableRubrics.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium">Penulis</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nama penulis"
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-surface-elevated)",
                }}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Judul</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul puisi, cerpen, resensi, atau catatan"
              className="w-full rounded-xl border px-3.5 py-2 text-sm"
              style={{
                borderColor: "var(--sk-border)",
                backgroundColor: "var(--sk-surface-elevated)",
              }}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium">Isi Tulisan</label>
            <textarea
              required
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tuliskan karya atau catatan Anda di sini..."
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed"
              style={{
                borderColor: "var(--sk-border)",
                backgroundColor: "var(--sk-surface-elevated)",
              }}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border px-4 py-2 text-xs font-medium"
              style={{ borderColor: "var(--sk-border)" }}
            >
              Batal
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-full px-5 py-2 text-xs font-semibold"
              style={{
                backgroundColor: "var(--sk-accent)",
                color: "#111",
              }}
            >
              Publikasikan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
