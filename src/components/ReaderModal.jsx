import { useEffect } from "react";

export default function ReaderModal({ post, onClose, onToggleLike, onToggleSave }) {
  useEffect(() => {
    if (!post) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-[740px] overflow-y-auto rounded-2xl border p-6 md:p-10"
        style={{
          borderColor: "var(--sk-border)",
          backgroundColor: "var(--sk-surface)",
        }}
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <span
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              backgroundColor: "var(--sk-accent-soft)",
              color: "var(--sk-accent)",
            }}
          >
            {post.rubric} · {post.readTime}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border px-3 py-1 text-xs"
            style={{ borderColor: "var(--sk-border)" }}
          >
            Tutup ✕
          </button>
        </div>

        <h2 className="font-editorial mb-2 text-3xl leading-tight font-normal md:text-4xl">
          {post.title}
        </h2>

        <div
          className="mb-8 flex flex-wrap items-center gap-3 border-b pb-4 text-xs"
          style={{
            borderColor: "var(--sk-border)",
            color: "var(--sk-muted)",
          }}
        >
          <span>Oleh {post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>

        <div className="whitespace-pre-line text-base leading-[1.9] md:text-[17px]">
          {post.content}
        </div>

        <div
          className="mt-10 flex items-center justify-between border-t pt-5 text-xs"
          style={{ borderColor: "var(--sk-border)" }}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLike(post.id)}
              className="cursor-pointer rounded-full border px-3.5 py-1.5 tabular-nums"
              style={{
                borderColor: post.liked ? "var(--sk-accent)" : "var(--sk-border)",
                backgroundColor: post.liked
                  ? "var(--sk-accent-soft)"
                  : "transparent",
                color: post.liked ? "var(--sk-accent)" : "var(--sk-text)",
              }}
            >
              ♥ Suka ({post.likes})
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(post.id)}
              className="cursor-pointer rounded-full border px-3.5 py-1.5"
              style={{
                borderColor: post.bookmarked
                  ? "var(--sk-accent)"
                  : "var(--sk-border)",
                backgroundColor: post.bookmarked
                  ? "var(--sk-accent-soft)"
                  : "transparent",
                color: post.bookmarked ? "var(--sk-accent)" : "var(--sk-text)",
              }}
            >
              {post.bookmarked ? "Tersimpan ✓" : "Simpan Karya"}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer underline underline-offset-4"
            style={{ color: "var(--sk-muted)" }}
          >
            Kembali ke arsip
          </button>
        </div>
      </div>
    </div>
  );
}
