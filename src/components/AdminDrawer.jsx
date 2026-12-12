import { useEffect, useState } from "react";

export default function AdminDrawer({
  open,
  siteMeta,
  posts,
  onClose,
  onSaveMeta,
  onSetFeatured,
  onToggleStatus,
  onDeletePost,
  onResetAll,
}) {
  const [title, setTitle] = useState(siteMeta.title);
  const [heroTitle, setHeroTitle] = useState(siteMeta.heroTitle);
  const [subtitle, setSubtitle] = useState(siteMeta.subtitle);
  const [author, setAuthor] = useState(siteMeta.author);

  useEffect(() => {
    setTitle(siteMeta.title);
    setHeroTitle(siteMeta.heroTitle);
    setSubtitle(siteMeta.subtitle);
    setAuthor(siteMeta.author);
  }, [siteMeta]);

  if (!open) return null;

  const handleMetaSubmit = (e) => {
    e.preventDefault();
    onSaveMeta({
      ...siteMeta,
      title: title.trim() || "Serpihan Kata",
      heroTitle:
        heroTitle.trim() || "Kepingan suara yang dirawat dalam aksara.",
      subtitle: subtitle.trim(),
      author: author.trim() || "AA",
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
            <h2 className="text-base font-semibold">Dasbor Kelola</h2>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer border px-2.5 py-1 text-xs"
              style={{ borderColor: "var(--sk-border)" }}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleMetaSubmit} className="space-y-3.5">
            <div
              className="text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: "var(--sk-muted)" }}
            >
              Tema &amp; Identitas Situs
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">Nama Situs</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border px-3 py-2 text-xs"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Judul Utama Beranda
              </label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full border px-3 py-2 text-xs"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Deskripsi Beranda
              </label>
              <textarea
                rows={2}
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full border px-3 py-2 text-xs"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Nama Penulis Bawaan
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full border px-3 py-2 text-xs"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer py-2 text-xs font-semibold"
              style={{
                backgroundColor: "var(--sk-accent)",
                color: "#fff",
              }}
            >
              Simpan Identitas
            </button>
          </form>

          <div className="space-y-3">
            <div
              className="text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: "var(--sk-muted)" }}
            >
              Daftar Karya ({posts.length})
            </div>

            <div className="space-y-2.5">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between gap-3 border p-2.5 text-xs"
                  style={{
                    borderColor: "var(--sk-border)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {post.coverImage && (
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-11 w-11 shrink-0 object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{post.title}</div>
                      <div style={{ color: "var(--sk-muted)" }}>
                        {post.rubric} · {post.status || "Terbit"}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => onSetFeatured(post.id)}
                      className="cursor-pointer border px-2 py-0.5 text-[11px]"
                      style={{
                        borderColor: post.featured
                          ? "var(--sk-accent)"
                          : "var(--sk-border)",
                        color: post.featured
                          ? "var(--sk-accent)"
                          : "var(--sk-muted)",
                      }}
                    >
                      {post.featured ? "Utama ★" : "Jadikan Utama"}
                    </button>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleStatus(post.id)}
                        className="cursor-pointer border px-2 py-0.5 text-[11px]"
                        style={{ borderColor: "var(--sk-border)" }}
                      >
                        {post.status === "Draf" ? "Terbitkan" : "Draf"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePost(post.id)}
                        className="cursor-pointer border px-2 py-0.5 text-[11px]"
                        style={{ borderColor: "var(--sk-border)" }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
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
            className="w-full cursor-pointer border py-2 text-xs font-medium"
            style={{ borderColor: "var(--sk-border)" }}
          >
            Reset Semua Data ke Bawaan
          </button>
        </div>
      </div>
    </div>
  );
}
