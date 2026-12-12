import { useEffect, useRef, useState } from "react";
import { CURATED_COVERS } from "../data/initialPosts";

export default function EditorModal({
  open,
  rubrics,
  defaultAuthor,
  onClose,
  onCreate,
}) {
  const selectableRubrics = rubrics.filter((r) => r !== "Semua");
  const fileInputRef = useRef(null);

  const [rubric, setRubric] = useState(selectableRubrics[0] || "Puisi");
  const [status, setStatus] = useState("Terbit");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState(defaultAuthor || "AA");
  const [featured, setFeatured] = useState(false);
  const [coverImage, setCoverImage] = useState(CURATED_COVERS[0].url);
  const [uploadNotice, setUploadNotice] = useState("");

  useEffect(() => {
    setAuthor(defaultAuthor || "AA");
  }, [defaultAuthor]);

  if (!open) return null;

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const estimatedMinutes = Math.max(1, Math.ceil(wordCount / 180));

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadNotice("Pilih file gambar (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setUploadNotice(
        "Ukuran file melebihi 1,5 MB. Gunakan URL gambar atau foto lebih kecil agar penyimpanan lokal tetap aman."
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCoverImage(String(reader.result || ""));
      setUploadNotice(`Foto "${file.name}" siap dipasang sebagai sampul.`);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const cleanContent = content.trim();
    const autoExcerpt =
      excerpt.trim() ||
      (cleanContent.length > 145
        ? `${cleanContent.slice(0, 145).trim()}...`
        : cleanContent);

    onCreate({
      id: `sk-${Date.now()}`,
      rubric,
      title: title.trim(),
      subtitle: subtitle.trim(),
      excerpt: autoExcerpt,
      content: cleanContent,
      coverImage: coverImage.trim(),
      author: author.trim() || defaultAuthor || "AA",
      date: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      readTime: `${estimatedMinutes} menit baca`,
      status,
      featured,
      likes: 0,
      liked: false,
      bookmarked: false,
    });

    setTitle("");
    setSubtitle("");
    setExcerpt("");
    setContent("");
    setFeatured(false);
    setUploadNotice("");
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto border p-6 md:p-8"
        style={{
          borderColor: "var(--sk-border)",
          backgroundColor: "var(--sk-surface)",
        }}
      >
        <div
          className="mb-6 flex items-center justify-between border-b pb-4"
          style={{ borderColor: "var(--sk-border)" }}
        >
          <div>
            <p
              className="text-[11px] font-semibold tracking-widest uppercase"
              style={{ color: "var(--sk-accent)" }}
            >
              Meja Tulis
            </p>
            <h2 className="font-editorial text-3xl font-normal">
              Unggah &amp; Tulis Karya Baru
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border px-3 py-1.5 text-xs"
            style={{ borderColor: "var(--sk-border)" }}
          >
            Tutup ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Kolom Kiri: Naskah */}
          <div className="space-y-4 md:col-span-7">
            <div>
              <label className="mb-1 block text-[11px] font-semibold tracking-wider uppercase">
                Judul Karya
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Hujan yang Menunda Pulang"
                className="w-full border px-3.5 py-2.5 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold tracking-wider uppercase">
                Subjudul atau Dedikasi (Opsional)
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Catatan singkat di bawah judul..."
                className="w-full border px-3.5 py-2 text-sm"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold tracking-wider uppercase">
                Ringkasan / Kutipan Pembuka
              </label>
              <textarea
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Akan tampil pada kartu arsip. Kosongkan jika ingin diambil otomatis dari awal naskah."
                className="w-full border px-3.5 py-2 text-xs leading-relaxed"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <label className="font-semibold tracking-wider uppercase">
                  Naskah Karya
                </label>
                <span style={{ color: "var(--sk-muted)" }}>
                  Estimasi {estimatedMinutes} menit baca
                </span>
              </div>
              <textarea
                required
                rows={9}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tulis puisi, cerpen, resensi, atau kata-kata Anda di sini. Gunakan baris kosong untuk memisahkan bait atau paragraf."
                className="w-full border px-3.5 py-2.5 text-sm leading-relaxed"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              />
            </div>
          </div>

          {/* Kolom Kanan: Meta & Sampul Karya */}
          <div className="space-y-4 md:col-span-5">
            <div
              className="space-y-3.5 border p-4"
              style={{
                borderColor: "var(--sk-border)",
                backgroundColor: "var(--sk-surface-elevated)",
              }}
            >
              <div>
                <label className="mb-1 block text-[11px] font-semibold tracking-wider uppercase">
                  Kategori Sastra
                </label>
                <select
                  value={rubric}
                  onChange={(e) => setRubric(e.target.value)}
                  className="w-full border px-3 py-2 text-xs"
                  style={{
                    borderColor: "var(--sk-border)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  {selectableRubrics.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold tracking-wider uppercase">
                  Status Publikasi
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full border px-3 py-2 text-xs"
                  style={{
                    borderColor: "var(--sk-border)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                >
                  <option value="Terbit">Terbit (Publik)</option>
                  <option value="Draf">Draf (Hanya di Dasbor)</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold tracking-wider uppercase">
                  Nama Penulis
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

              <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                <span>Tampilkan sebagai Karya Utama di halaman depan</span>
              </label>
            </div>

            <div
              className="space-y-3 border p-4"
              style={{
                borderColor: "var(--sk-border)",
                backgroundColor: "var(--sk-surface-elevated)",
              }}
            >
              <div className="text-[11px] font-semibold tracking-wider uppercase">
                Sampul Karya
              </div>

              <div
                className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden border p-3"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              >
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt="Pratinjau Sampul"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full items-center justify-center text-xs"
                    style={{ color: "var(--sk-muted)" }}
                  >
                    Pratinjau Sampul
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full cursor-pointer border py-2 text-xs font-medium"
                style={{
                  borderColor: "var(--sk-border)",
                  backgroundColor: "var(--sk-bg)",
                }}
              >
                ↑ Unggah Sampul dari Perangkat
              </button>

              <div>
                <label
                  className="mb-1 block text-[11px]"
                  style={{ color: "var(--sk-muted)" }}
                >
                  Atau tempel tautan gambar (URL)
                </label>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://..."
                  className="w-full border px-3 py-1.5 text-xs"
                  style={{
                    borderColor: "var(--sk-border)",
                    backgroundColor: "var(--sk-bg)",
                  }}
                />
              </div>

              <div>
                <div
                  className="mb-1.5 text-[11px]"
                  style={{ color: "var(--sk-muted)" }}
                >
                  Atau pilih ilustrasi kurasi:
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {CURATED_COVERS.map((item) => {
                    const selected = coverImage === item.url;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setCoverImage(item.url);
                          setUploadNotice(`Memilih sampul "${item.label}".`);
                        }}
                        className="aspect-square cursor-pointer overflow-hidden border"
                        style={{
                          borderColor: selected
                            ? "var(--sk-accent)"
                            : "var(--sk-border)",
                          borderWidth: selected ? "2px" : "1px",
                        }}
                        title={item.label}
                      >
                        <img
                          src={item.url}
                          alt={item.label}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {uploadNotice && (
                <p
                  className="text-[11px]"
                  style={{ color: "var(--sk-accent)" }}
                >
                  {uploadNotice}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border px-4 py-2 text-xs font-medium"
                style={{ borderColor: "var(--sk-border)" }}
              >
                Batal
              </button>
              <button
                type="submit"
                className="cursor-pointer px-5 py-2 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--sk-accent)",
                  color: "#fff",
                }}
              >
                {status === "Terbit" ? "Publikasikan Karya" : "Simpan Draf"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
