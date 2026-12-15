import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Bookmark,
  Edit3,
  MessageSquare,
  Send,
  ThumbsUp,
  Trash2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ideaApi } from "../api/ideaApi";

const IdeaDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [idea, setIdea] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const [commentText, setCommentText] = useState("");
  const [posting, setPosting] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const loadDetails = async () => {
    setLoading(true);
    setImgFailed(false);
    try {
      const data = await ideaApi.getById(id);
      setIdea(data);
      setComments(data.comments || []);
    } catch (err) {
      toast.error(err.message || "Could not load idea");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetails();
  }, [id]);

  useEffect(() => {
    let active = true;
    if (!user) {
      setBookmarked(false);
      return;
    }

    ideaApi
      .getBookmarks()
      .then((list) => {
        if (active && Array.isArray(list)) {
          setBookmarked(list.some((item) => item._id === id));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [id, user]);

  const handleUpvote = async () => {
    try {
      const updated = await ideaApi.upvote(id);
      setIdea((prev) => ({ ...prev, upvotes: updated.upvotes }));
      toast.success("Upvoted idea");
    } catch (err) {
      toast.error(err.message || "Could not upvote");
    }
  };

  const handleToggleBookmark = async () => {
    try {
      const res = await ideaApi.toggleBookmark(id);
      setBookmarked(Boolean(res.bookmarked));
      toast.success(
        res.bookmarked ? "Saved to bookmarks" : "Removed from bookmarks"
      );
    } catch (err) {
      toast.error(err.message || "Could not update bookmark");
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setPosting(true);
    try {
      const created = await ideaApi.addComment(id, {
        text: commentText,
        userName: user?.displayName || "Member",
        userEmail: user?.email || "",
      });
      setComments((prev) => [created, ...prev]);
      setIdea((prev) => ({
        ...prev,
        commentsCount: (prev.commentsCount || 0) + 1,
      }));
      setCommentText("");
      toast.success("Comment added");
    } catch (err) {
      toast.error(err.message || "Could not add comment");
    } finally {
      setPosting(false);
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditingText(comment.text);
  };

  const handleSaveEdit = async (commentId) => {
    if (!editingText.trim()) return;
    try {
      const updated = await ideaApi.updateComment(commentId, {
        text: editingText,
        userEmail: user?.email || "",
      });
      setComments((prev) =>
        prev.map((c) => (c._id === commentId ? updated : c))
      );
      setEditingId(null);
      setEditingText("");
      toast.success("Comment updated");
    } catch (err) {
      toast.error(err.message || "Could not update comment");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await ideaApi.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      setIdea((prev) => ({
        ...prev,
        commentsCount: Math.max(0, (prev.commentsCount || 1) - 1),
      }));
      toast.success("Comment deleted");
    } catch (err) {
      toast.error(err.message || "Could not delete comment");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="rounded-2xl bg-base-200 border border-base-300 p-8 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Idea Not Found</h1>
        <Link to="/ideas" className="btn btn-primary btn-sm rounded-xl">
          Back to Ideas
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link to="/ideas" className="btn btn-ghost btn-sm gap-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Ideas</span>
      </Link>

      <article className="rounded-3xl bg-base-200 border border-base-300 overflow-hidden">
        {idea.imageURL && !imgFailed && (
          <div className="h-64 sm:h-80 w-full overflow-hidden bg-base-300">
            <img
              src={idea.imageURL}
              alt={idea.title}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="badge badge-primary badge-soft">
                {idea.category}
              </span>
              {idea.estimatedBudget !== null &&
                idea.estimatedBudget !== undefined && (
                  <span className="badge badge-outline">
                    Budget: ${idea.estimatedBudget}
                  </span>
                )}
            </div>
            <span className="text-xs text-base-content/65">
              By {idea.authorName || "Builder"}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-base-content">
            {idea.title}
          </h1>

          <p className="text-base text-base-content/80 leading-relaxed">
            {idea.shortDescription}
          </p>

          {idea.detailedDescription && (
            <div className="space-y-1.5">
              <h2 className="font-display text-base font-bold">Overview</h2>
              <p className="text-sm text-base-content/75 leading-relaxed whitespace-pre-line">
                {idea.detailedDescription}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {idea.problemStatement && (
              <div className="rounded-2xl bg-base-100 border border-base-300 p-4 space-y-1">
                <h3 className="font-display text-sm font-bold text-primary">
                  Problem Statement
                </h3>
                <p className="text-sm text-base-content/75">
                  {idea.problemStatement}
                </p>
              </div>
            )}

            {idea.proposedSolution && (
              <div className="rounded-2xl bg-base-100 border border-base-300 p-4 space-y-1">
                <h3 className="font-display text-sm font-bold text-secondary">
                  Proposed Solution
                </h3>
                <p className="text-sm text-base-content/75">
                  {idea.proposedSolution}
                </p>
              </div>
            )}
          </div>

          {idea.targetAudience && (
            <p className="text-sm text-base-content/75">
              <span className="font-semibold text-base-content">
                Target Audience:
              </span>{" "}
              {idea.targetAudience}
            </p>
          )}

          {idea.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {idea.tags.map((tag) => (
                <span key={tag} className="badge badge-ghost text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-base-300 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleUpvote}
                className="btn btn-primary btn-sm rounded-xl gap-2"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Upvote ({idea.upvotes || 0})</span>
              </button>

              <button
                type="button"
                onClick={handleToggleBookmark}
                className={`btn btn-sm rounded-xl gap-2 ${
                  bookmarked
                    ? "btn-secondary"
                    : "btn-outline border-base-300"
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${bookmarked ? "fill-current" : ""}`}
                />
                <span>{bookmarked ? "Bookmarked" : "Bookmark"}</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm text-base-content/70">
              <MessageSquare className="w-4 h-4" />
              <span>{comments.length} comments</span>
            </span>
          </div>
        </div>
      </article>

      {/* Comment System */}
      <section className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-xl font-bold text-base-content">
          Feedback &amp; Comments ({comments.length})
        </h2>

        <form
          onSubmit={handleAddComment}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            required
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Share helpful feedback..."
            className="input input-bordered flex-1 rounded-xl bg-base-100"
          />
          <button
            type="submit"
            disabled={posting}
            className="btn btn-primary rounded-xl gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{posting ? "Posting..." : "Comment"}</span>
          </button>
        </form>

        <div className="space-y-3">
          {comments.length === 0 ? (
            <p className="text-sm text-base-content/65">
              No comments yet. Start the conversation.
            </p>
          ) : (
            comments.map((c) => {
              const isOwner = user?.email && c.userEmail === user.email;
              const isEditing = editingId === c._id;

              return (
                <div
                  key={c._id}
                  className="rounded-2xl bg-base-100 border border-base-300 p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-sm text-base-content">
                        {c.userName || "Member"}
                      </span>
                      <span className="text-xs text-base-content/55 ml-2">
                        {new Date(c.createdAt).toLocaleString()}
                      </span>
                    </div>

                    {isOwner && !isEditing && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEdit(c)}
                          className="btn btn-ghost btn-xs rounded-lg gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteComment(c._id)}
                          className="btn btn-ghost btn-xs text-error rounded-lg gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="input input-bordered input-sm flex-1 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(c._id)}
                        className="btn btn-primary btn-sm rounded-lg"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="btn btn-ghost btn-sm rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-base-content/80">{c.text}</p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

export default IdeaDetails;
