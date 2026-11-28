import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPosts } from "./api/posts.js";
import { CreatePost } from "./components/CreatePost.jsx";
import { PostList } from "./components/PostList.jsx";

export function Blog() {
  const [author, setAuthor] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("descending");
  const [showComposer, setShowComposer] = useState(false);
  const postsQuery = useQuery({
    queryKey: ["posts", { author, sortBy, sortOrder }],
    queryFn: () => getPosts({ author, sortBy, sortOrder }),
  });
  const posts = useMemo(
    () => (Array.isArray(postsQuery.data) ? postsQuery.data : []),
    [postsQuery.data],
  );

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Blog LAN home">
          <span className="brand-mark">BL</span>
          <span>Blog LANE</span>
        </a>
        <nav className="topnav" aria-label="Main navigation">
          <a href="#stories">Stories</a>
          <a href="#about">About</a>
        </nav>
        <button
          className="button button-dark top-write"
          onClick={() => setShowComposer((v) => !v)}
        >
          {showComposer ? "Close editor" : "Write a story"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> A little space for big ideas
          </p>
          <h1>
            Stories worth
            <br />
            <em>sharing.</em>
          </h1>
          <p className="hero-description">
            A simple place to collect thoughts, share what you’re learning, and
            discover fresh perspectives.
          </p>
          <button
            className="button button-accent"
            onClick={() => setShowComposer(true)}
          >
            Share your first story <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-note">
            <span>
              IDEAS
              <br />
              IN MOTION
            </span>
            <b>✳</b>
          </div>
          <div className="art-sticker">
            READ
            <br />
            CREATE
            <br />
            REPEAT
          </div>
        </div>
      </section>

      {showComposer && (
        <section className="composer-panel" aria-label="Create a story">
          <div className="section-kicker">YOUR NEXT STORY</div>
          <CreatePost onCreated={() => setShowComposer(false)} />
        </section>
      )}

      <section className="stories-section" id="stories">
        <div className="section-heading">
          <div>
            <p className="section-kicker">THE COLLECTION</p>
            <h2>
              Latest stories<span className="heading-period">.</span>
            </h2>
          </div>
          <span className="story-count">
            {posts.length} {posts.length === 1 ? "STORY" : "STORIES"}
          </span>
        </div>
        <div className="toolbar">
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              aria-label="Filter by author"
              placeholder="Find stories by author..."
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </label>
          <div className="sort-controls">
            <label>
              <span className="sr-only">Sort field</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="createdAt">Date created</option>
                <option value="updatedAt">Recently updated</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Sort order</span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="descending">Newest first</option>
                <option value="ascending">Oldest first</option>
              </select>
            </label>
          </div>
        </div>
        {postsQuery.isLoading && (
          <div className="state-panel">
            <span className="loader" />
            Loading stories...
          </div>
        )}
        {postsQuery.isError && (
          <div className="state-panel state-error">
            <strong>We couldn’t load the stories.</strong>
            <span>{postsQuery.error.message}</span>
            <button
              className="button button-outline"
              onClick={() => postsQuery.refetch()}
            >
              Try again
            </button>
          </div>
        )}
        {postsQuery.isSuccess && <PostList posts={posts} />}
      </section>
      <footer className="footer" id="about">
        <span className="brand brand-footer">
          <span className="brand-mark">BL</span>
          <span>Blog LANE</span>
        </span>
        <span>Made for curious minds. © {new Date().getFullYear()}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
