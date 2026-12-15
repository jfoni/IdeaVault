const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000")
  .trim()
  .replace(/\/+$/, "");

export function getStoredToken() {
  return localStorage.getItem("ideavault-token") || "";
}

async function request(path, options = {}) {
  const token = getStoredToken();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(`${BASE_URL}${cleanPath}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const ideaApi = {
  createJwt: (payload) =>
    request("/api/jwt", { method: "POST", body: JSON.stringify(payload) }),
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
  remove: (id) => request(`/api/ideas/${id}`, { method: "DELETE" }),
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
  deleteComment: (commentId) =>
    request(`/api/comments/${commentId}`, { method: "DELETE" }),
  getBookmarks: () => request("/api/bookmarks"),
  toggleBookmark: (ideaId) =>
    request("/api/bookmarks/toggle", {
      method: "POST",
      body: JSON.stringify({ ideaId }),
    }),
  getInteractions: () => request("/api/interactions"),
};
