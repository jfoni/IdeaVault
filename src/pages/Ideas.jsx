import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowRight, MessageSquare, Search, TrendingUp } from "lucide-react";
import { ideaApi } from "../api/ideaApi";

const CATEGORIES = ["All", "Tech", "Health", "AI", "Education", "SaaS", "Sustainability"];

const Ideas = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    let active = true;
    const loadIdeas = async () => {
      setLoading(true);
      try {
        const data = await ideaApi.getAll({ search, category, sort });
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
  }, [search, category, sort]);

  const handleCategoryChange = (nextCat) => {
    setCategory(nextCat);
    if (nextCat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", nextCat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
            Explore Ideas
          </h1>
          <p className="text-sm text-base-content/75">
            Browse concepts from builders and share your feedback.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ideas..."
              className="input input-bordered w-full sm:w-60 pl-10 rounded-xl bg-base-100"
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
            Try another keyword or switch category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea) => (
            <article
              key={idea._id}
              className="rounded-2xl bg-base-200/80 border border-base-300 overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
            >
              <div>
                {idea.imageURL && (
                  <div className="h-44 w-full overflow-hidden bg-base-300">
                    <img
                      src={idea.imageURL}
                      alt={idea.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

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
          ))}
        </div>
      )}
    </div>
  );
};

export default Ideas;
