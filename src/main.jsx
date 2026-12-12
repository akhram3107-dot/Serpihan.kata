import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  DEFAULT_SITE_META,
  INITIAL_POSTS,
  RUBRICS,
} from "./data/initialPosts";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FilterBar from "./components/FilterBar";
import PostCard from "./components/PostCard";
import ReaderModal from "./components/ReaderModal";
import EditorModal from "./components/EditorModal";
import AdminDrawer from "./components/AdminDrawer";

const STORAGE_POSTS_KEY = "sk_posts_v2";
const STORAGE_META_KEY = "sk_meta_v2";

function App() {
  const searchInputRef = useRef(null);

  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_POSTS_KEY);
      if (!saved) return INITIAL_POSTS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length ? parsed : INITIAL_POSTS;
    } catch {
      return INITIAL_POSTS;
    }
  });

  const [siteMeta, setSiteMeta] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_META_KEY);
      if (!saved) return DEFAULT_SITE_META;
      return { ...DEFAULT_SITE_META, ...JSON.parse(saved) };
    } catch {
      return DEFAULT_SITE_META;
    }
  });

  const [activeRubric, setActiveRubric] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [activePostId, setActivePostId] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(posts));
    } catch {
      // Abaikan jika kapasitas penyimpanan lokal penuh
    }
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_META_KEY, JSON.stringify(siteMeta));
    } catch {
      // Abaikan jika kapasitas penyimpanan lokal penuh
    }
    document.documentElement.dataset.theme = siteMeta.theme || "paper";
    document.title = `${siteMeta.title} — ${siteMeta.heroTitle}`;
  }, [siteMeta]);

  const publishedPosts = useMemo(
    () => posts.filter((p) => (p.status || "Terbit") === "Terbit"),
    [posts]
  );

  const featuredPost = useMemo(
    () => publishedPosts.find((p) => p.featured) || publishedPosts[0] || null,
    [publishedPosts]
  );

  const countsByRubric = useMemo(() => {
    const counts = { Semua: publishedPosts.length };
    for (const r of RUBRICS) {
      if (r === "Semua") continue;
      counts[r] = publishedPosts.filter((p) => p.rubric === r).length;
    }
    return counts;
  }, [publishedPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publishedPosts.filter((post) => {
      const matchRubric =
        activeRubric === "Semua" || post.rubric === activeRubric;
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.subtitle || "").toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q);
      return matchRubric && matchQuery;
    });

    if (sortOrder === "popular") {
      return [...list].sort((a, b) => (b.likes || 0) - (a.likes || 0));
    }
    return list;
  }, [publishedPosts, activeRubric, searchQuery, sortOrder]);

  const activePost = useMemo(
    () => posts.find((p) => p.id === activePostId) || null,
    [posts, activePostId]
  );

  const handleToggleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        const nextLiked = !post.liked;
        return {
          ...post,
          liked: nextLiked,
          likes: Math.max(0, post.likes + (nextLiked ? 1 : -1)),
        };
      })
    );
  };

  const handleCreatePost = (newPost) => {
    setPosts((prev) => {
      const updated = newPost.featured
        ? prev.map((p) => ({ ...p, featured: false }))
        : prev;
      return [newPost, ...updated];
    });
  };

  const handleSetFeatured = (id) => {
    setPosts((prev) =>
      prev.map((p) => ({ ...p, featured: p.id === id }))
    );
  };

  const handleToggleStatus = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "Draf" ? "Terbit" : "Draf" }
          : p
      )
    );
  };

  const handleDeletePost = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    if (activePostId === id) setActivePostId(null);
  };

  const handleResetAll = () => {
    setPosts(INITIAL_POSTS);
    setSiteMeta(DEFAULT_SITE_META);
    localStorage.removeItem(STORAGE_POSTS_KEY);
    localStorage.removeItem(STORAGE_META_KEY);
  };

  const handleToggleTheme = () => {
    setSiteMeta((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "paper" : "dark",
    }));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        siteTitle={siteMeta.title}
        theme={siteMeta.theme}
        onToggleTheme={handleToggleTheme}
        onOpenEditor={() => setEditorOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        onFocusSearch={() => {
          document
            .getElementById("koleksi")
            ?.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => searchInputRef.current?.focus(), 200);
        }}
      />

      <HeroSection
        eyebrow={siteMeta.eyebrow}
        heroTitle={siteMeta.heroTitle}
        subtitle={siteMeta.subtitle}
        featuredPost={featuredPost}
        totalPublished={publishedPosts.length}
        onReadFeatured={(post) => setActivePostId(post.id)}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 md:px-10">
        <FilterBar
          rubrics={RUBRICS}
          activeRubric={activeRubric}
          onSelectRubric={setActiveRubric}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          countsByRubric={countsByRubric}
          searchInputRef={searchInputRef}
        />

        {filteredPosts.length === 0 ? (
          <div
            className="border p-12 text-center text-xs"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
              color: "var(--sk-muted)",
            }}
          >
            Tidak ada karya terbit yang cocok dengan filter atau kata kunci.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onRead={(item) => setActivePostId(item.id)}
                onToggleLike={handleToggleLike}
              />
            ))}
          </div>
        )}
      </main>

      <footer
        className="border-t py-6 text-xs"
        style={{
          borderColor: "var(--sk-border)",
          color: "var(--sk-muted)",
        }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-4 sm:flex-row md:px-10">
          <span>
            {siteMeta.title} · {siteMeta.author}
          </span>
          <span>Data tersimpan lokal di peramban</span>
        </div>
      </footer>

      <ReaderModal
        post={activePost}
        onClose={() => setActivePostId(null)}
        onToggleLike={handleToggleLike}
      />

      <EditorModal
        open={editorOpen}
        rubrics={RUBRICS}
        defaultAuthor={siteMeta.author}
        onClose={() => setEditorOpen(false)}
        onCreate={handleCreatePost}
      />

      <AdminDrawer
        open={adminOpen}
        siteMeta={siteMeta}
        posts={posts}
        onClose={() => setAdminOpen(false)}
        onSaveMeta={(nextMeta) => setSiteMeta(nextMeta)}
        onSetFeatured={handleSetFeatured}
        onToggleStatus={handleToggleStatus}
        onDeletePost={handleDeletePost}
        onResetAll={handleResetAll}
      />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
