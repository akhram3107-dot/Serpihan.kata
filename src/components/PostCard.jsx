export default function PostCard({ post, onRead, onToggleLike }) {
  return (
    <article
      className="group flex flex-col justify-between border transition-colors"
      style={{
        borderColor: "var(--sk-border)",
        backgroundColor: "var(--sk-surface)",
      }}
    >
      <div>
        <div
          onClick={() => onRead(post)}
          className="aspect-[4/3] w-full cursor-pointer overflow-hidden border-b"
          style={{
            borderColor: "var(--sk-border)",
            backgroundColor: "var(--sk-surface-elevated)",
          }}
        >
          {post.coverImage ? (
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center text-xs"
              style={{ color: "var(--sk-muted)" }}
            >
              Tanpa Sampul
            </div>
          )}
        </div>

        <div className="space-y-2.5 p-5">
          <div
            className="flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase"
            style={{ color: "var(--sk-muted)" }}
          >
            <span style={{ color: "var(--sk-accent)" }}>{post.rubric}</span>
            <span>{post.readTime}</span>
          </div>

          <h3
            onClick={() => onRead(post)}
            className="font-editorial cursor-pointer text-2xl leading-snug font-normal group-hover:underline"
          >
            {post.title}
          </h3>

          {post.subtitle && (
            <p
              className="text-xs italic"
              style={{ color: "var(--sk-muted)" }}
            >
              {post.subtitle}
            </p>
          )}

          <p
            onClick={() => onRead(post)}
            className="line-clamp-3 cursor-pointer text-xs leading-relaxed sm:text-sm"
            style={{ color: "var(--sk-muted)" }}
          >
            {post.excerpt}
          </p>
        </div>
      </div>

      <div
        className="flex items-center justify-between border-t px-5 py-3 text-xs"
        style={{
          borderColor: "var(--sk-border)",
          color: "var(--sk-muted)",
        }}
      >
        <span>
          {post.author} · {post.date}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className="cursor-pointer border px-2 py-0.5 tabular-nums"
            style={{
              borderColor: post.liked ? "var(--sk-accent)" : "var(--sk-border)",
              color: post.liked ? "var(--sk-accent)" : "var(--sk-muted)",
            }}
          >
            ♥ {post.likes}
          </button>

          <button
            type="button"
            onClick={() => onRead(post)}
            className="cursor-pointer font-medium"
            style={{ color: "var(--sk-text)" }}
          >
            Baca →
          </button>
        </div>
      </div>
    </article>
  );
}
