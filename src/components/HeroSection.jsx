export default function HeroSection({ title, subtitle, totalPosts }) {
  return (
    <section
      id="top"
      className="border-b py-12 md:py-16"
      style={{ borderColor: "var(--sk-border)" }}
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-10">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-8">
            <p
              className="text-xs font-medium tracking-widest uppercase"
              style={{ color: "var(--sk-accent)" }}
            >
              Arsip Sastra &amp; Catatan
            </p>
            <h1 className="font-editorial text-4xl leading-[1.1] font-normal tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p
              className="max-w-xl text-sm leading-relaxed md:text-base"
              style={{ color: "var(--sk-muted)" }}
            >
              {subtitle}
            </p>
          </div>

          <div
            className="flex items-center justify-between gap-6 rounded-xl border p-4 md:col-span-4 md:justify-end"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
            }}
          >
            <div>
              <div
                className="text-xs tracking-wider uppercase"
                style={{ color: "var(--sk-muted)" }}
              >
                Total Karya
              </div>
              <div className="text-2xl font-semibold tabular-nums">
                {totalPosts}
              </div>
            </div>
            <div
              className="h-8 w-[1px]"
              style={{ backgroundColor: "var(--sk-border)" }}
            />
            <div>
              <div
                className="text-xs tracking-wider uppercase"
                style={{ color: "var(--sk-muted)" }}
              >
                Rubrik
              </div>
              <div className="text-2xl font-semibold tabular-nums">7</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
