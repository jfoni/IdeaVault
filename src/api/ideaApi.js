const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const ideaApi = {
  getTrending: () => request("/api/ideas/trending"),
  getAll: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return request(`/api/ideas${qs ? `?${qs}` : ""}`);
  },
  getById: (id) => request(`/api/ideas/${id}`),
  create: (payload) =>
    request("/api/ideas", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) =>
    request(`/api/ideas/${id}`, { method: "PATCH", body: JSON.stringify(payload) }),
  remove: (id, email) =>
    request(`/api/ideas/${id}?email=${encodeURIComponent(email || "")}`, {
      method: "DELETE",
    }),
  upvote: (id) => request(`/api/ideas/${id}/upvote`, { method: "PATCH" }),
  addComment: (id, payload) =>
    request(`/api/ideas/${id}/comments`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateComment: (commentId, payload) =>
    request(`/api/comments/${commentId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteComment: (commentId, email) =>
    request(
      `/api/comments/${commentId}?email=${encodeURIComponent(email || "")}`,
      { method: "DELETE" }
    ),
  getInteractions: (email) =>
    request(`/api/interactions?email=${encodeURIComponent(email)}`),
};
