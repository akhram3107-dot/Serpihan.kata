import { useEffect } from "react";

export default function ReaderModal({ post, onClose, onToggleLike }) {
  useEffect(() => {
    if (!post) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-[740px] overflow-y-auto border p-6 md:p-10"
        style={{
          borderColor: "var(--sk-border)",
          backgroundColor: "var(--sk-surface)",
        }}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <span
            className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: "var(--sk-accent)" }}
          >
            {post.rubric} · {post.readTime}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border px-3 py-1 text-xs"
            style={{ borderColor: "var(--sk-border)" }}
          >
            Tutup ✕
          </button>
        </div>

        {post.coverImage && (
          <div
            className="mb-6 overflow-hidden border"
            style={{ borderColor: "var(--sk-border)" }}
          >
            <img
              src={post.coverImage}
              alt={post.title}
              className="max-h-80 w-full object-cover"
            />
          </div>
        )}

        <h2 className="font-editorial text-3xl font-normal md:text-4xl">
          {post.title}
        </h2>

        {post.subtitle && (
          <p className="mt-1 text-sm italic" style={{ color: "var(--sk-muted)" }}>
            {post.subtitle}
          </p>
        )}

        <div
          className="my-5 flex flex-wrap items-center gap-3 border-y py-2.5 text-xs"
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
          className="mt-8 flex items-center justify-between border-t pt-4 text-xs"
          style={{ borderColor: "var(--sk-border)" }}
        >
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className="cursor-pointer border px-3.5 py-1.5 tabular-nums"
            style={{
              borderColor: post.liked ? "var(--sk-accent)" : "var(--sk-border)",
              color: post.liked ? "var(--sk-accent)" : "var(--sk-text)",
            }}
          >
            ♥ Suka ({post.likes})
          </button>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer underline underline-offset-4"
            style={{ color: "var(--sk-muted)" }}
          >
            Kembali ke koleksi
          </button>
        </div>
      </div>
    </div>
  );
}
