export default function Navbar({
  siteTitle,
  theme,
  onToggleTheme,
  onOpenEditor,
  onOpenAdmin,
  onFocusSearch,
}) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--sk-border)",
        backgroundColor: "color-mix(in oklab, var(--sk-bg) 88%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 md:px-10">
        <div className="flex items-center gap-6">
          <a
            href="#beranda"
            className="border px-3 py-1 text-base font-semibold tracking-tight transition-opacity hover:opacity-85"
            style={{ borderColor: "var(--sk-border)" }}
          >
            {siteTitle}
          </a>

          <nav className="hidden items-center gap-5 text-xs md:flex" style={{ color: "var(--sk-muted)" }}>
            <a href="#beranda" className="transition-opacity hover:opacity-100">
              Beranda
            </a>
            <a href="#koleksi" className="transition-opacity hover:opacity-100">
              Karya
            </a>
            <a href="#koleksi" className="transition-opacity hover:opacity-100">
              Kategori
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="cursor-pointer transition-opacity hover:opacity-100"
            >
              Dasbor
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            className="hidden cursor-pointer border px-3 py-1.5 text-xs font-medium sm:inline-block"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
            }}
          >
            Cari Karya
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="cursor-pointer border px-3 py-1.5 text-xs font-medium"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
            }}
          >
            {theme === "dark" ? "Kertas" : "Gelap"}
          </button>

          <button
            type="button"
            onClick={onOpenEditor}
            className="cursor-pointer px-3.5 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--sk-accent)",
              color: "#fff",
            }}
          >
            + Tulis Karya
          </button>
        </div>
      </div>
    </header>
  );
}
