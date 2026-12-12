export default function Navbar({
  siteTitle,
  theme,
  onToggleTheme,
  onOpenEditor,
  onOpenAdmin,
  savedCount,
}) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--sk-border)",
        backgroundColor: "color-mix(in oklab, var(--sk-bg) 82%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 md:px-10">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight transition-opacity hover:opacity-85"
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-semibold"
            style={{
              backgroundColor: "var(--sk-accent-soft)",
              color: "var(--sk-accent)",
            }}
          >
            SK
          </span>
          <span className="font-editorial text-2xl font-normal tracking-normal">
            {siteTitle}
          </span>
        </a>

        <nav className="flex items-center gap-2 sm:gap-3">
          <span
            className="hidden text-xs tabular-nums sm:inline"
            style={{ color: "var(--sk-muted)" }}
          >
            Tersimpan: {savedCount}
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            className="cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
            }}
            aria-label="Ganti tema tampilan"
          >
            {theme === "dark" ? "Mode Kertas" : "Mode Gelap"}
          </button>

          <button
            type="button"
            onClick={onOpenEditor}
            className="cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--sk-accent)",
              color: "#111",
            }}
          >
            + Tulis
          </button>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface-elevated)",
              color: "var(--sk-muted)",
            }}
          >
            Kelola
          </button>
        </nav>
      </div>
    </header>
  );
}
