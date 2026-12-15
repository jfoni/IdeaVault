import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

const RoutePlaceholder = ({ title, description }) => (
  <div className="rounded-2xl bg-base-200 border border-base-300 p-8">
    <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
      {title}
    </h1>
    <p className="mt-2 text-base-content/75">{description}</p>
  </div>
);

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route
          path="ideas"
          element={
            <RoutePlaceholder
              title="Explore Startup Ideas"
              description="Browse community ideas, filter by category, and join validation discussions."
            />
          }
        />
        <Route
          path="ideas/:id"
          element={
            <RoutePlaceholder
              title="Idea Details & Discussion"
              description="Inspect full concept details, problem statement, and community feedback."
            />
          }
        />
        <Route
          path="add-idea"
          element={
            <RoutePlaceholder
              title="Add a New Idea"
              description="Pitch a new startup concept for community review and validation."
            />
          }
        />
        <Route
          path="my-ideas"
          element={
            <RoutePlaceholder
              title="My Submitted Ideas"
              description="Manage, edit, or update the ideas you have shared."
            />
          }
        />
        <Route
          path="my-interactions"
          element={
            <RoutePlaceholder
              title="My Interactions"
              description="Track your comments, upvotes, and ongoing discussions."
            />
          }
        />
        <Route
          path="profile"
          element={
            <RoutePlaceholder
              title="Profile Management"
              description="Update your display name, profile photo, and account preferences."
            />
          }
        />
        <Route
          path="login"
          element={
            <RoutePlaceholder
              title="Login to IdeaVault"
              description="Sign in to post ideas, comment, and manage your workspace."
            />
          }
        />
        <Route
          path="register"
          element={
            <RoutePlaceholder
              title="Create an IdeaVault Account"
              description="Join the community to pitch concepts and give constructive feedback."
            />
          }
        />
        <Route
          path="*"
          element={
            <RoutePlaceholder
              title="404 — Page Not Found"
              description="The route you requested does not exist on IdeaVault."
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
