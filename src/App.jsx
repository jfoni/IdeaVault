import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./pages/Home";
import Ideas from "./pages/Ideas";
import IdeaDetails from "./pages/IdeaDetails";
import AddIdea from "./pages/AddIdea";
import MyIdeas from "./pages/MyIdeas";
import MyInteractions from "./pages/MyInteractions";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="ideas" element={<Ideas />} />
        <Route
          path="ideas/:id"
          element={
            <PrivateRoute>
              <IdeaDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="add-idea"
          element={
            <PrivateRoute>
              <AddIdea />
            </PrivateRoute>
          }
        />
        <Route
          path="my-ideas"
          element={
            <PrivateRoute>
              <MyIdeas />
            </PrivateRoute>
          }
        />
        <Route
          path="my-interactions"
          element={
            <PrivateRoute>
              <MyInteractions />
            </PrivateRoute>
          }
        />
        <Route
          path="profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
