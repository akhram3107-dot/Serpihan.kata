import { useState, useEffect } from "react";

export default function AdminDrawer({
  open,
  siteMeta,
  posts,
  onClose,
  onSaveMeta,
  onDeletePost,
  onResetAll,
}) {
  const [title, setTitle] = useState(siteMeta.title);
  const [subtitle, setSubtitle] = useState(siteMeta.subtitle);
  const [author, setAuthor] = useState(siteMeta.author);

  useEffect(() => {
    setTitle(siteMeta.title);
    setSubtitle(siteMeta.subtitle);
    setAuthor(siteMeta.author);
  }, [siteMeta]);

  if (!open) return null;

  const handleMetaSubmit = (e) => {
    e.preventDefault();
    onSaveMeta({
      ...siteMeta,
      title: title.trim() || "Serpihan Kata",
      subtitle: subtitle.trim(),
      author: author.trim() || "Redaksi Serpihan Kata",
    });
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l p-6"
        style={{
          borderColor: "var(--sk-border)",
          backgroundColor: "var(--sk-surface)",
        }}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Kelola Situs &amp; Karya</h2>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border px-2.5 py-1 text-xs"
              style={{ borderColor: "var(--sk-border)" }}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleMetaSubmit} className="space-y-4">
            <div
              className="text-xs font-medium tracking-wider uppercase"
              style={{ color: "var(--sk-muted)" }}
            >
              Identitas Halaman
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Judul Situs</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-surface-elevated)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Deskripsi</label>
              <textarea
                rows={2}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-surface-elevated)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Penulis Bawaan
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-surface-elevated)",
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: "var(--sk-accent)",
                color: "#111",
              }}
            >
              Simpan Pengaturan
            </button>
          </form>

          <div className="space-y-3">
            <div
              className="text-xs font-medium tracking-wider uppercase"
              style={{ color: "var(--sk-muted)" }}
            >
              Daftar Karya ({posts.length})
            </div>

            <div className="space-y-2">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between gap-3 rounded-xl border p-3 text-xs"
                  style={{
                    borderColor: "var(--sk-border)",
                    backgroundColor: "var(--sk-surface-elevated)",
                  }}
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium">{post.title}</div>
                    <div style={{ color: "var(--sk-muted)" }}>
                      {post.rubric} · {post.date}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeletePost(post.id)}
                    className="shrink-0 cursor-pointer rounded-full border px-2.5 py-1 text-xs"
                    style={{ borderColor: "var(--sk-border)" }}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-8 border-t pt-4"
          style={{ borderColor: "var(--sk-border)" }}
        >
          <button
            type="button"
            onClick={onResetAll}
            className="w-full cursor-pointer rounded-full border px-4 py-2 text-xs font-medium"
            style={{ borderColor: "var(--sk-border)" }}
          >
            Reset Semua Data ke Bawaan
          </button>
        </div>
      </div>
    </div>
  );
}
