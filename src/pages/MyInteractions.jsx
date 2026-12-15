import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Bookmark, MessageSquare } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ideaApi } from "../api/ideaApi";

const MyInteractions = () => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [commentedIdeas, setCommentedIdeas] = useState([]);
  const [bookmarkedIdeas, setBookmarkedIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const data = await ideaApi.getInteractions();
        if (active) {
          setComments(data.comments || []);
          setCommentedIdeas(data.commentedIdeas || []);
          setBookmarkedIdeas(data.bookmarkedIdeas || []);
        }
      } catch (err) {
        toast.error(err.message || "Failed to load interactions");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
          My Interactions
        </h1>
        <p className="text-sm text-base-content/75 mt-1">
          Ideas you have commented on, saved bookmarks, and your feedback history.
        </p>
      </div>

      {loading ? (
        <div className="min-h-[240px] flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : (
        <>
          {/* Bookmarked Ideas */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold inline-flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-secondary" />
              <span>Bookmarked Ideas ({bookmarkedIdeas.length})</span>
            </h2>
            {bookmarkedIdeas.length === 0 ? (
              <div className="rounded-2xl bg-base-200 border border-base-300 p-6 text-sm text-base-content/70">
                No bookmarked ideas yet.{" "}
                <Link
                  to="/ideas"
                  className="text-primary font-semibold hover:underline"
                >
                  Browse ideas
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bookmarkedIdeas.map((idea) => (
                  <div
                    key={idea._id}
                    className="rounded-2xl bg-base-200 border border-base-300 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <span className="badge badge-secondary badge-soft text-xs">
                        {idea.category}
                      </span>
                      <h3 className="font-display font-bold text-base-content">
                        {idea.title}
                      </h3>
                      <p className="text-xs text-base-content/70 line-clamp-2">
                        {idea.shortDescription}
                      </p>
                    </div>
                    <Link
                      to={`/ideas/${idea._id}`}
                      className="btn btn-outline btn-xs rounded-lg self-start"
                    >
                      Open Idea
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Commented Ideas */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">
              Commented Ideas ({commentedIdeas.length})
            </h2>
            {commentedIdeas.length === 0 ? (
              <div className="rounded-2xl bg-base-200 border border-base-300 p-6 text-sm text-base-content/70">
                You haven&apos;t commented on any ideas yet.{" "}
                <Link
                  to="/ideas"
                  className="text-primary font-semibold hover:underline"
                >
                  Explore ideas
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {commentedIdeas.map((idea) => (
                  <div
                    key={idea._id}
                    className="rounded-2xl bg-base-200 border border-base-300 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <span className="badge badge-primary badge-soft text-xs">
                        {idea.category}
                      </span>
                      <h3 className="font-display font-bold text-base-content">
                        {idea.title}
                      </h3>
                      <p className="text-xs text-base-content/70 line-clamp-2">
                        {idea.shortDescription}
                      </p>
                    </div>
                    <Link
                      to={`/ideas/${idea._id}`}
                      className="btn btn-outline btn-xs rounded-lg self-start"
                    >
                      Open Thread
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Your Comments */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold">
              Your Comments ({comments.length})
            </h2>
            {comments.length === 0 ? (
              <p className="text-sm text-base-content/65">
                No comments posted yet.
              </p>
            ) : (
              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c._id}
                    className="rounded-2xl bg-base-200 border border-base-300 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-base-content/65">
                      <span className="inline-flex items-center gap-1 font-medium text-base-content">
                        <MessageSquare className="w-3.5 h-3.5 text-primary" />
                        <Link
                          to={`/ideas/${c.ideaId}`}
                          className="hover:underline"
                        >
                          {c.ideaTitle || "Idea"}
                        </Link>
                      </span>
                      <span>{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-base-content/85">{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default MyInteractions;
