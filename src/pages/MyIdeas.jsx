import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Edit3, Plus, Trash2, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ideaApi } from "../api/ideaApi";

const CATEGORIES = ["Tech", "Health", "AI", "Education", "SaaS", "Sustainability"];

const MyIdeas = () => {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingIdea, setEditingIdea] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    category: "Tech",
    shortDescription: "",
    detailedDescription: "",
    problemStatement: "",
    proposedSolution: "",
    targetAudience: "",
    estimatedBudget: "",
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const [deletingIdea, setDeletingIdea] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchMyIdeas = async () => {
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
    fetchMyIdeas();
  }, [user?.email]);

  const openEditModal = (idea) => {
    setEditingIdea(idea);
    setEditForm({
      title: idea.title || "",
      category: idea.category || "Tech",
      shortDescription: idea.shortDescription || "",
      detailedDescription: idea.detailedDescription || "",
      problemStatement: idea.problemStatement || "",
      proposedSolution: idea.proposedSolution || "",
      targetAudience: idea.targetAudience || "",
      estimatedBudget: idea.estimatedBudget ?? "",
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingIdea) return;
    setSavingEdit(true);
    try {
      const updated = await ideaApi.update(editingIdea._id, {
        ...editForm,
        userEmail: user?.email || "",
      });
      setIdeas((prev) =>
        prev.map((item) => (item._id === editingIdea._id ? updated : item))
      );
      setEditingIdea(null);
      toast.success("Idea updated");
    } catch (err) {
      toast.error(err.message || "Failed to update idea");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingIdea) return;
    setDeleting(true);
    try {
      await ideaApi.remove(deletingIdea._id, user?.email || "");
      setIdeas((prev) => prev.filter((item) => item._id !== deletingIdea._id));
      setDeletingIdea(null);
      toast.success("Idea deleted");
    } catch (err) {
      toast.error(err.message || "Failed to delete idea");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
            My Ideas
          </h1>
          <p className="text-sm text-base-content/75 mt-1">
            Manage or remove the ideas you have shared.
          </p>
        </div>

        <Link to="/add-idea" className="btn btn-primary rounded-xl gap-2 self-start sm:self-auto">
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
          <p className="font-display text-lg font-bold">You haven&apos;t posted any ideas yet</p>
          <Link to="/add-idea" className="btn btn-primary btn-sm rounded-xl">
            Post Your First Idea
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea) => (
            <div
              key={idea._id}
              className="rounded-2xl bg-base-200 border border-base-300 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <span className="badge badge-primary badge-soft text-xs">
                  {idea.category}
                </span>
                <h2 className="font-display text-lg font-bold text-base-content">
                  {idea.title}
                </h2>
                <p className="text-sm text-base-content/75 line-clamp-2">
                  {idea.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-base-300 flex items-center justify-between gap-2">
                <Link to={`/ideas/${idea._id}`} className="btn btn-ghost btn-xs">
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
            </div>
          ))}
        </div>
      )}

      {/* Update Modal */}
      {editingIdea && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-base-100 border border-base-300 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Update Idea</h2>
              <button
                type="button"
                onClick={() => setEditingIdea(null)}
                className="btn btn-ghost btn-xs btn-circle"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-3">
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-xs font-medium">Title</span>
                </label>
                <input
                  type="text"
                  required
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="input input-bordered input-sm rounded-xl"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text text-xs font-medium">Category</span>
                  </label>
                  <select
                    value={editForm.category}
                    onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    className="select select-bordered select-sm rounded-xl"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text text-xs font-medium">Budget</span>
                  </label>
                  <input
                    type="number"
                    value={editForm.estimatedBudget}
                    onChange={(e) =>
                      setEditForm({ ...editForm, estimatedBudget: e.target.value })
                    }
                    className="input input-bordered input-sm rounded-xl"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text text-xs font-medium">Short Description</span>
                </label>
                <input
                  type="text"
                  required
                  value={editForm.shortDescription}
                  onChange={(e) =>
                    setEditForm({ ...editForm, shortDescription: e.target.value })
                  }
                  className="input input-bordered input-sm rounded-xl"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text text-xs font-medium">Detailed Description</span>
                </label>
                <textarea
                  rows={3}
                  value={editForm.detailedDescription}
                  onChange={(e) =>
                    setEditForm({ ...editForm, detailedDescription: e.target.value })
                  }
                  className="textarea textarea-bordered textarea-sm rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingIdea(null)}
                  className="btn btn-ghost btn-sm rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="btn btn-primary btn-sm rounded-xl"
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
          <div className="w-full max-w-md rounded-3xl bg-base-100 border border-base-300 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-base-content">
              Delete Idea?
            </h2>
            <p className="text-sm text-base-content/75">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-base-content">
                &ldquo;{deletingIdea.title}&rdquo;
              </span>
              ? This action cannot be undone.
            </p>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingIdea(null)}
                className="btn btn-ghost btn-sm rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="btn btn-error btn-sm rounded-xl"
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
