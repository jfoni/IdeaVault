import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Lightbulb, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ideaApi } from "../api/ideaApi";

const CATEGORIES = ["Tech", "Health", "AI", "Education", "SaaS", "Sustainability"];

const AddIdea = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    detailedDescription: "",
    category: "Tech",
    tags: "",
    imageURL: "",
    estimatedBudget: "",
    targetAudience: "",
    problemStatement: "",
    proposedSolution: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await ideaApi.create({
        ...form,
        authorName: user?.displayName || "Builder",
        authorEmail: user?.email || "",
        authorPhoto: user?.photoURL || "",
      });
      toast.success("Idea submitted");
      navigate("/ideas");
    } catch (err) {
      toast.error(err.message || "Could not submit idea");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
          <Lightbulb className="w-4 h-4" />
          <span>New Pitch</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
          Add a Startup Idea
        </h1>
        <p className="mt-1.5 text-sm text-base-content/75">
          Share the problem, who it helps, and how you plan to solve it.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 space-y-5"
      >
        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Idea Title *</span>
          </label>
          <input
            type="text"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            placeholder="e.g., Smart Study Planner for Exam Weeks"
            className="input input-bordered w-full rounded-xl bg-base-100"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Category *</span>
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="select select-bordered w-full rounded-xl bg-base-100"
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
              <span className="label-text font-medium">Estimated Budget (Optional)</span>
            </label>
            <input
              type="number"
              name="estimatedBudget"
              min="0"
              value={form.estimatedBudget}
              onChange={handleChange}
              placeholder="e.g., 1500"
              className="input input-bordered w-full rounded-xl bg-base-100"
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Short Description *</span>
          </label>
          <input
            type="text"
            name="shortDescription"
            required
            value={form.shortDescription}
            onChange={handleChange}
            placeholder="One clear sentence about what this does"
            className="input input-bordered w-full rounded-xl bg-base-100"
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Detailed Description *</span>
          </label>
          <textarea
            name="detailedDescription"
            required
            rows={4}
            value={form.detailedDescription}
            onChange={handleChange}
            placeholder="Explain how it works in everyday use..."
            className="textarea textarea-bordered w-full rounded-xl bg-base-100"
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Problem Statement *</span>
          </label>
          <textarea
            name="problemStatement"
            required
            rows={2}
            value={form.problemStatement}
            onChange={handleChange}
            placeholder="What hurts or slows people down right now?"
            className="textarea textarea-bordered w-full rounded-xl bg-base-100"
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Proposed Solution *</span>
          </label>
          <textarea
            name="proposedSolution"
            required
            rows={2}
            value={form.proposedSolution}
            onChange={handleChange}
            placeholder="How does your product fix that problem?"
            className="textarea textarea-bordered w-full rounded-xl bg-base-100"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Target Audience *</span>
            </label>
            <input
              type="text"
              name="targetAudience"
              required
              value={form.targetAudience}
              onChange={handleChange}
              placeholder="e.g., University students, clinics"
              className="input input-bordered w-full rounded-xl bg-base-100"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Tags (Optional)</span>
            </label>
            <input
              type="text"
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="mvp, students, productivity"
              className="input input-bordered w-full rounded-xl bg-base-100"
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Image URL *</span>
          </label>
          <input
            type="url"
            name="imageURL"
            required
            value={form.imageURL}
            onChange={handleChange}
            placeholder="https://example.com/idea-cover.jpg"
            className="input input-bordered w-full rounded-xl bg-base-100"
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary rounded-xl gap-2 px-6"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? "Submitting..." : "Submit Idea"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddIdea;
