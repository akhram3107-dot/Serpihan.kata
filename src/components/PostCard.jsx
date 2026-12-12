export default function PostCard({ post, onRead, onToggleLike, onToggleSave }) {
  return (
    <article
      className="group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-150"
      style={{
        borderColor: "var(--sk-border)",
        backgroundColor: "var(--sk-surface)",
      }}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span
            className="rounded-full px-2.5 py-1 font-medium"
            style={{
              backgroundColor: "var(--sk-accent-soft)",
              color: "var(--sk-accent)",
            }}
          >
            {post.rubric}
          </span>
          <span className="tabular-nums" style={{ color: "var(--sk-muted)" }}>
            {post.readTime}
          </span>
        </div>

        <h2
          onClick={() => onRead(post)}
          className="font-editorial cursor-pointer text-2xl leading-snug font-normal transition-opacity group-hover:opacity-85"
        >
          {post.title}
        </h2>

        <p
          onClick={() => onRead(post)}
          className="line-clamp-3 cursor-pointer text-sm leading-relaxed"
          style={{ color: "var(--sk-muted)" }}
        >
          {post.excerpt}
        </p>
      </div>

      <div
        className="mt-6 flex items-center justify-between gap-3 border-t pt-4 text-xs"
        style={{ borderColor: "var(--sk-border)" }}
      >
        <div>
          <div className="font-medium">{post.author}</div>
          <div style={{ color: "var(--sk-muted)" }}>{post.date}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className="cursor-pointer rounded-full border px-2.5 py-1 tabular-nums transition-colors"
            style={{
              borderColor: post.liked ? "var(--sk-accent)" : "var(--sk-border)",
              backgroundColor: post.liked
                ? "var(--sk-accent-soft)"
                : "transparent",
              color: post.liked ? "var(--sk-accent)" : "var(--sk-muted)",
            }}
          >
            ♥ {post.likes}
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(post.id)}
            className="cursor-pointer rounded-full border px-2.5 py-1 transition-colors"
            style={{
              borderColor: post.bookmarked
                ? "var(--sk-accent)"
                : "var(--sk-border)",
              backgroundColor: post.bookmarked
                ? "var(--sk-accent-soft)"
                : "transparent",
              color: post.bookmarked ? "var(--sk-accent)" : "var(--sk-muted)",
            }}
          >
            {post.bookmarked ? "Tersimpan" : "Simpan"}
          </button>

          <button
            type="button"
            onClick={() => onRead(post)}
            className="cursor-pointer rounded-full border px-3 py-1 font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface-elevated)",
            }}
          >
            Baca
          </button>
        </div>
      </div>
    </article>
  );
}
