import { StrictMode, useEffect, useMemo, useState } from "react";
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

const STORAGE_POSTS_KEY = "sk_posts_v1";
const STORAGE_META_KEY = "sk_meta_v1";

function App() {
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_POSTS_KEY);
      if (!saved) return INITIAL_POSTS;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : INITIAL_POSTS;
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
  const [onlySaved, setOnlySaved] = useState(false);
  const [activePostId, setActivePostId] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_META_KEY, JSON.stringify(siteMeta));
    document.documentElement.dataset.theme = siteMeta.theme || "dark";
    document.title = `${siteMeta.title} — Arsip Tulisan & Catatan`;
  }, [siteMeta]);

  const activePost = useMemo(
    () => posts.find((p) => p.id === activePostId) || null,
    [posts, activePostId]
  );

  const savedCount = useMemo(
    () => posts.filter((p) => p.bookmarked).length,
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchRubric =
        activeRubric === "Semua" || post.rubric === activeRubric;
      const matchSaved = !onlySaved || post.bookmarked;
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchRubric && matchSaved && matchSearch;
    });
  }, [posts, activeRubric, onlySaved, searchQuery]);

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

  const handleToggleSave = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, bookmarked: !post.bookmarked } : post
      )
    );
  };

  const handleCreatePost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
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
    <div className="min-h-screen flex flex-col">
      <Navbar
        siteTitle={siteMeta.title}
        theme={siteMeta.theme}
        onToggleTheme={handleToggleTheme}
        onOpenEditor={() => setEditorOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        savedCount={savedCount}
      />

      <HeroSection
        title={siteMeta.title}
        subtitle={siteMeta.subtitle}
        totalPosts={posts.length}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-10 md:px-10">
        <FilterBar
          rubrics={RUBRICS}
          activeRubric={activeRubric}
          onSelectRubric={setActiveRubric}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onlySaved={onlySaved}
          onToggleOnlySaved={() => setOnlySaved((v) => !v)}
          resultCount={filteredPosts.length}
        />

        {filteredPosts.length === 0 ? (
          <div
            className="rounded-2xl border p-12 text-center text-sm"
            style={{
              borderColor: "var(--sk-border)",
              backgroundColor: "var(--sk-surface)",
              color: "var(--sk-muted)",
            }}
          >
            Tidak ada tulisan yang sesuai dengan filter atau kata kunci saat ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onRead={(item) => setActivePostId(item.id)}
                onToggleLike={handleToggleLike}
                onToggleSave={handleToggleSave}
              />
            ))}
          </div>
        )}
      </main>

      <footer
        className="border-t py-8 text-xs"
        style={{
          borderColor: "var(--sk-border)",
          color: "var(--sk-muted)",
        }}
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 sm:flex-row md:px-10">
          <span>
            {siteMeta.title} · {siteMeta.author}
          </span>
          <span>Disimpan lokal di peramban (`localStorage`)</span>
        </div>
      </footer>

      <ReaderModal
        post={activePost}
        onClose={() => setActivePostId(null)}
        onToggleLike={handleToggleLike}
        onToggleSave={handleToggleSave}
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
