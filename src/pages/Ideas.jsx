import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Lightbulb,
  MessageSquare,
  RotateCcw,
  Search,
  TrendingUp,
} from "lucide-react";
import { ideaApi } from "../api/ideaApi";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = ["All", "Tech", "Health", "AI", "Education", "SaaS", "Sustainability"];

const IdeaCardCover = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="h-44 w-full bg-gradient-to-br from-primary/15 via-base-300 to-secondary/15 flex items-center justify-center">
        <Lightbulb className="w-8 h-8 text-primary/60" />
      </div>
    );
  }

  return (
    <div className="h-44 w-full overflow-hidden bg-base-300">
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const Ideas = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [ideas, setIdeas] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    let active = true;
    const loadIdeas = async () => {
      setLoading(true);
      try {
        const data = await ideaApi.getAll({
          search,
          category,
          sort,
          startDate,
          endDate,
        });
        if (active) setIdeas(data);
      } catch (err) {
        toast.error(err.message || "Failed to load ideas");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadIdeas();
    return () => {
      active = false;
    };
  }, [search, category, sort, startDate, endDate]);

  useEffect(() => {
    if (!user) {
      setBookmarkedIds(new Set());
      return;
    }
    ideaApi
      .getBookmarks()
      .then((list) => setBookmarkedIds(new Set(list.map((item) => item._id))))
      .catch(() => {});
  }, [user]);

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    if (nextCat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", nextCat);
    }
    setSearchParams(searchParams);
  };

  const handleToggleBookmark = async (ideaId) => {
    if (!user) {
      toast.error("Please login to bookmark ideas");
      return;
    }
    try {
      const res = await ideaApi.toggleBookmark(ideaId);
      setBookmarkedIds((prev) => {
        const next = new Set(prev);
        if (res.bookmarked) next.add(ideaId);
        else next.delete(ideaId);
        return next;
      });
      toast.success(res.bookmarked ? "Saved to bookmarks" : "Removed from bookmarks");
    } catch (err) {
      toast.error(err.message || "Could not update bookmark");
    }
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setStartDate("");
    setEndDate("");
    setSort("newest");
    setSearchParams({});
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
              Explore Ideas
            </h1>
            <p className="text-sm text-base-content/75">
              Search by title, filter by category or date range, and save favorites.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by idea title..."
                className="input input-bordered w-full sm:w-64 pl-10 rounded-xl bg-base-100"
              />
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort ideas"
              className="select select-bordered rounded-xl bg-base-100"
            >
              <option value="newest">Newest First</option>
              <option value="upvotes">Most Upvoted</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Date Range Filter ($gte, $lte) */}
        <div className="pt-4 border-t border-base-300 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-base-content/70">
            <Calendar className="w-3.5 h-3.5 text-primary" />
            <span>Date Range:</span>
          </span>

          <input
            type="date"
            aria-label="Start date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input input-bordered input-sm rounded-xl bg-base-100"
          />
          <span className="text-xs text-base-content/50">to</span>
          <input
            type="date"
            aria-label="End date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="input input-bordered input-sm rounded-xl bg-base-100"
          />

          {(search || category !== "All" || startDate || endDate || sort !== "newest") && (
            <button
              type="button"
              onClick={resetFilters}
              className="btn btn-ghost btn-xs rounded-lg gap-1 text-primary"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`btn btn-sm rounded-xl ${
              category === cat ? "btn-primary" : "btn-ghost border border-base-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="min-h-[300px] flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : ideas.length === 0 ? (
        <div className="rounded-2xl bg-base-200 border border-base-300 p-10 text-center space-y-3">
          <p className="font-display text-lg font-bold text-base-content">
            No ideas found
          </p>
          <p className="text-sm text-base-content/70">
            Try another title keyword, category, or date range.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea) => {
            const isBookmarked = bookmarkedIds.has(idea._id);

            return (
              <article
                key={idea._id}
                className="rounded-2xl bg-base-200/80 border border-base-300 overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
              >
                <div>
                  <div className="relative">
                    <IdeaCardCover src={idea.imageURL} alt={idea.title} />
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(idea._id)}
                      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark idea"}
                      className={`btn btn-circle btn-sm absolute top-3 right-3 border border-base-300 ${
                        isBookmarked
                          ? "btn-primary"
                          : "bg-base-100/90 text-base-content hover:bg-base-100"
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`}
                      />
                    </button>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="badge badge-primary badge-soft text-xs font-medium">
                        {idea.category}
                      </span>
                      <span className="text-xs text-base-content/60">
                        {idea.authorName || "Builder"}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-base-content line-clamp-1">
                      {idea.title}
                    </h2>

                    <p className="text-sm text-base-content/75 line-clamp-2 leading-relaxed">
                      {idea.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-base-300 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs font-medium text-base-content/75">
                    <span className="inline-flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-primary" />
                      {idea.upvotes || 0}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                      {idea.commentsCount || 0}
                    </span>
                  </div>

                  <Link
                    to={`/ideas/${idea._id}`}
                    className="btn btn-primary btn-sm rounded-lg gap-1"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Ideas;
