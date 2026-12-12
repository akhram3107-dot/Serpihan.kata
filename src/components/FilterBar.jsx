export default function FilterBar({
  rubrics,
  activeRubric,
  onSelectRubric,
  searchQuery,
  onSearchChange,
  onlySaved,
  onToggleOnlySaved,
  resultCount,
}) {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari judul, isi tulisan, atau penulis..."
            className="w-full rounded-xl border px-4 py-2.5 text-sm transition-colors focus:outline-none"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
            }}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleOnlySaved}
            className="cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors"
            style={{
              borderColor: onlySaved ? "var(--sk-accent)" : "var(--sk-border)",
              backgroundColor: onlySaved
                ? "var(--sk-accent-soft)"
                : "var(--sk-surface)",
              color: onlySaved ? "var(--sk-accent)" : "var(--sk-text)",
            }}
          >
            {onlySaved ? "Menampilkan Tersimpan ✓" : "Hanya Tersimpan"}
          </button>

          <span
            className="text-xs tabular-nums"
            style={{ color: "var(--sk-muted)" }}
          >
            {resultCount} entri
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {rubrics.map((rubric) => {
          const isActive = activeRubric === rubric;
          return (
            <button
              key={rubric}
              type="button"
              onClick={() => onSelectRubric(rubric)}
              className="shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all"
              style={{
                borderColor: isActive ? "var(--sk-accent)" : "var(--sk-border)",
                backgroundColor: isActive
                  ? "var(--sk-accent)"
                  : "var(--sk-surface)",
                color: isActive ? "#111" : "var(--sk-muted)",
              }}
            >
              {rubric}
            </button>
          );
        })}
      </div>
    </div>
  );
}
