import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Edit3, Plus, Trash2, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ideaApi } from "../api/ideaApi";

const CATEGORIES = [
  "Tech",
  "Health",
  "AI",
  "Education",
  "SaaS",
  "Sustainability",
];

const emptyEditForm = {
  title: "",
  category: "Tech",
  estimatedBudget: "",
  shortDescription: "",
  detailedDescription: "",
  problemStatement: "",
  proposedSolution: "",
  targetAudience: "",
  tags: "",
  imageURL: "",
};

const MyIdeas = () => {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingIdea, setEditingIdea] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [savingEdit, setSavingEdit] = useState(false);

  const [deletingIdea, setDeletingIdea] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadMyIdeas = async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const data = await ideaApi.getAll({ authorEmail: user.email });
      setIdeas(data);
    } catch (err) {
      toast.error(err.message || "Failed to load your ideas");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyIdeas();
  }, [user?.email]);

  const openEditModal = (idea) => {
    setEditingIdea(idea);
    setEditForm({
      title: idea.title || "",
      category: idea.category || "Tech",
      estimatedBudget:
        idea.estimatedBudget !== null && idea.estimatedBudget !== undefined
          ? String(idea.estimatedBudget)
          : "",
      shortDescription: idea.shortDescription || "",
      detailedDescription: idea.detailedDescription || "",
      problemStatement: idea.problemStatement || "",
      proposedSolution: idea.proposedSolution || "",
      targetAudience: idea.targetAudience || "",
      tags: Array.isArray(idea.tags) ? idea.tags.join(", ") : idea.tags || "",
      imageURL: idea.imageURL || "",
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingIdea) return;
    setSavingEdit(true);
    try {
      const payload = {
        ...editForm,
        estimatedBudget:
          editForm.estimatedBudget === "" ? null : Number(editForm.estimatedBudget),
        tags: editForm.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const updated = await ideaApi.update(editingIdea._id, payload);
      setIdeas((prev) =>
        prev.map((item) => (item._id === editingIdea._id ? updated : item))
      );
      toast.success("Idea updated");
      setEditingIdea(null);
    } catch (err) {
      toast.error(err.message || "Could not update idea");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingIdea) return;
    setDeleting(true);
    try {
      await ideaApi.remove(deletingIdea._id);
      setIdeas((prev) => prev.filter((item) => item._id !== deletingIdea._id));
      toast.success("Idea deleted");
      setDeletingIdea(null);
    } catch (err) {
      toast.error(err.message || "Could not delete idea");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
            My Ideas
          </h1>
          <p className="text-sm text-base-content/75 mt-1">
            Manage, update all details, or remove ideas you submitted.
          </p>
        </div>

        <Link to="/add-idea" className="btn btn-primary rounded-xl gap-2">
          <Plus className="w-4 h-4" />
          <span>Add Idea</span>
        </Link>
      </div>

      {loading ? (
        <div className="min-h-[260px] flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : ideas.length === 0 ? (
        <div className="rounded-2xl bg-base-200 border border-base-300 p-10 text-center space-y-3">
          <p className="font-display text-lg font-bold">
            You haven&apos;t posted any ideas yet
          </p>
          <Link to="/add-idea" className="btn btn-primary btn-sm rounded-xl">
            Post Your First Idea
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea) => (
            <article
              key={idea._id}
              className="rounded-2xl bg-base-200 border border-base-300 p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-primary badge-soft text-xs">
                    {idea.category}
                  </span>
                  <span className="text-xs text-base-content/60">
                    {idea.upvotes || 0} upvotes
                  </span>
                </div>

                <h2 className="font-display text-lg font-bold text-base-content">
                  {idea.title}
                </h2>

                <p className="text-sm text-base-content/75 line-clamp-2">
                  {idea.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-base-300 flex items-center justify-between gap-2">
                <Link
                  to={`/ideas/${idea._id}`}
                  className="btn btn-ghost btn-xs rounded-lg"
                >
                  Details
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(idea)}
                    className="btn btn-outline btn-xs rounded-lg gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Update</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingIdea(idea)}
                    className="btn btn-error btn-outline btn-xs rounded-lg gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Full Update Modal */}
      {editingIdea && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-base-100 border border-base-300 rounded-3xl max-w-2xl w-full p-6 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Update Idea</h2>
              <button
                type="button"
                onClick={() => setEditingIdea(null)}
                className="btn btn-ghost btn-sm btn-circle"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Idea Title</span>
                </label>
                <input
                  type="text"
                  required
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm({ ...editForm, title: e.target.value })
                  }
                  className="input input-bordered rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Category</span>
                  </label>
                  <select
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm({ ...editForm, category: e.target.value })
                    }
                    className="select select-bordered rounded-xl"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">
                      Estimated Budget ($)
                    </span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={editForm.estimatedBudget}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        estimatedBudget: e.target.value,
                      })
                    }
                    className="input input-bordered rounded-xl"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Short Description
                  </span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={editForm.shortDescription}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      shortDescription: e.target.value,
                    })
                  }
                  className="textarea textarea-bordered rounded-xl"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">
                    Detailed Description
                  </span>
                </label>
                <textarea
                  rows={3}
                  value={editForm.detailedDescription}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      detailedDescription: e.target.value,
                    })
                  }
                  className="textarea textarea-bordered rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">
                      Problem Statement
                    </span>
                  </label>
                  <textarea
                    rows={2}
                    value={editForm.problemStatement}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        problemStatement: e.target.value,
                      })
                    }
                    className="textarea textarea-bordered rounded-xl"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">
                      Proposed Solution
                    </span>
                  </label>
                  <textarea
                    rows={2}
                    value={editForm.proposedSolution}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        proposedSolution: e.target.value,
                      })
                    }
                    className="textarea textarea-bordered rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">
                      Target Audience
                    </span>
                  </label>
                  <input
                    type="text"
                    value={editForm.targetAudience}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        targetAudience: e.target.value,
                      })
                    }
                    className="input input-bordered rounded-xl"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">
                      Tags (comma separated)
                    </span>
                  </label>
                  <input
                    type="text"
                    value={editForm.tags}
                    onChange={(e) =>
                      setEditForm({ ...editForm, tags: e.target.value })
                    }
                    placeholder="ai, saas, productivity"
                    className="input input-bordered rounded-xl"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Image URL</span>
                </label>
                <input
                  type="url"
                  value={editForm.imageURL}
                  onChange={(e) =>
                    setEditForm({ ...editForm, imageURL: e.target.value })
                  }
                  placeholder="https://..."
                  className="input input-bordered rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingIdea(null)}
                  className="btn btn-ghost rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="btn btn-primary rounded-xl"
                >
                  {savingEdit ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingIdea && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-base-100 border border-base-300 rounded-3xl max-w-md w-full p-6 space-y-4">
            <h2 className="font-display text-xl font-bold">Delete Idea?</h2>
            <p className="text-sm text-base-content/75">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-base-content">
                &ldquo;{deletingIdea.title}&rdquo;
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingIdea(null)}
                className="btn btn-ghost rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="btn btn-error rounded-xl"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyIdeas;
