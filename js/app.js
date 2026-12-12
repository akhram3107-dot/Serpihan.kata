const STORAGE_KEY = "serpihan_kata_items_v1";

const DEFAULT_NOTES = [
  {
    id: "note-1",
    category: "Puisi",
    content: "Tidak semua yang pergi benar-benar hilang;\nbeberapa tinggal sebagai jeda di antara napas.",
    author: "R. Pramudya",
    date: "10 Des 2026",
    likes: 12,
    liked: false,
  },
  {
    id: "note-2",
    category: "Sunyi",
    content: "Di jam-jam ketika kota mulai merendahkan suara, kata-kata menemukan bentuknya yang paling jujur.",
    author: "Nadia Kusuma",
    date: "08 Des 2026",
    likes: 9,
    liked: false,
  },
  {
    id: "note-3",
    category: "Refleksi",
    content: "Selesai tidak selalu berarti menang. Kadang cukup berarti berdamai dengan proses yang pelan.",
    author: "Dimas Aditya",
    date: "05 Des 2026",
    likes: 19,
    liked: true,
  },
  {
    id: "note-4",
    category: "Rindu",
    content: "Ada rindu yang tidak menuntut pulang—hanya ingin diakui bahwa ia pernah singgah.",
    author: "Saraswati",
    date: "02 Des 2026",
    likes: 15,
    liked: false,
  },
];

let notes = loadNotes();
let activeCategory = "Semua";
let searchQuery = "";

const notesGrid = document.getElementById("notesGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const resetStorageBtn = document.getElementById("resetStorageBtn");

const modalBackdrop = document.getElementById("modalBackdrop");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");
const noteForm = document.getElementById("noteForm");

const readerBackdrop = document.getElementById("readerBackdrop");
const closeReaderBtn = document.getElementById("closeReaderBtn");
const readerCategory = document.getElementById("readerCategory");
const readerContent = document.getElementById("readerContent");
const readerAuthor = document.getElementById("readerAuthor");
const readerDate = document.getElementById("readerDate");

const toast = document.getElementById("toast");
let toastTimer = null;

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...DEFAULT_NOTES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_NOTES];
  } catch {
    return [...DEFAULT_NOTES];
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2200);
}

function getFilteredNotes() {
  return notes.filter((item) => {
    const matchCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.content.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });
}

function renderNotes() {
  const filtered = getFilteredNotes();
  resultCount.textContent = `Menampilkan ${filtered.length} dari ${notes.length} serpihan`;

  if (!filtered.length) {
    notesGrid.innerHTML = `
      <div class="empty-state">
        <p>Belum ada serpihan kata yang cocok dengan pencarian atau filter ini.</p>
      </div>
    `;
    return;
  }

  notesGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="note-card" data-id="${escapeHtml(item.id)}">
        <div>
          <span class="badge">${escapeHtml(item.category)}</span>
          <p class="note-quote" data-action="read" title="Klik untuk mode baca">${escapeHtml(item.content)}</p>
        </div>
        <div class="note-footer">
          <div>
            <div class="note-author">${escapeHtml(item.author)}</div>
            <div>${escapeHtml(item.date)}</div>
          </div>
          <div class="card-actions">
            <button
              class="action-chip-btn ${item.liked ? "liked" : ""}"
              data-action="like"
              type="button"
              aria-pressed="${item.liked}"
            >
              ♥ ${item.likes}
            </button>
            <button class="action-chip-btn" data-action="copy" type="button">
              Salin
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function openCreateModal() {
  modalBackdrop.classList.remove("hidden");
  document.getElementById("noteAuthor").focus();
}

function closeCreateModal() {
  modalBackdrop.classList.add("hidden");
  noteForm.reset();
}

function openReader(note) {
  readerCategory.textContent = note.category;
  readerContent.textContent = note.content;
  readerAuthor.textContent = `— ${note.author}`;
  readerDate.textContent = note.date;
  readerBackdrop.classList.remove("hidden");
}

function closeReader() {
  readerBackdrop.classList.add("hidden");
}

// Event Listeners
searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderNotes();
});

categoryFilters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  categoryFilters.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip === btn);
  });
  renderNotes();
});

notesGrid.addEventListener("click", async (e) => {
  const card = e.target.closest(".note-card");
  if (!card) return;
  const note = notes.find((n) => n.id === card.dataset.id);
  if (!note) return;

  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;

  if (action === "read") {
    openReader(note);
  } else if (action === "like") {
    note.liked = !note.liked;
    note.likes += note.liked ? 1 : -1;
    saveNotes();
    renderNotes();
  } else if (action === "copy") {
    const formatted = `"${note.content}" — ${note.author}`;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast("Kutipan disalin ke clipboard");
    } catch {
      showToast("Gagal menyalin teks");
    }
  }
});

openModalBtn.addEventListener("click", openCreateModal);
closeModalBtn.addEventListener("click", closeCreateModal);
cancelModalBtn.addEventListener("click", closeCreateModal);

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeCreateModal();
});

closeReaderBtn.addEventListener("click", closeReader);
readerBackdrop.addEventListener("click", (e) => {
  if (e.target === readerBackdrop) closeReader();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCreateModal();
    closeReader();
  }
});

noteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(noteForm);
  const category = String(formData.get("category") || "Puisi");
  const author = String(formData.get("author") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!author || !content) return;

  const newNote = {
    id: `note-${Date.now()}`,
    category,
    author,
    content,
    date: new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    likes: 0,
    liked: false,
  };

  notes = [newNote, ...notes];
  saveNotes();
  renderNotes();
  closeCreateModal();
  showToast("Serpihan kata berhasil disimpan");
});

resetStorageBtn.addEventListener("click", () => {
  notes = [...DEFAULT_NOTES];
  saveNotes();
  renderNotes();
  showToast("Data dikembalikan ke bawaan");
});

renderNotes();
