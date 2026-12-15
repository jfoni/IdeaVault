import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Camera, Check, Mail, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateUserProfile } = useAuth();

  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(user?.displayName || "");
    setPhotoURL(user?.photoURL || "");
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile(name, photoURL);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err?.message || "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  const renderAvatar = () => {
    if (photoURL?.trim()) {
      return (
        <img
          src={photoURL.trim()}
          alt={name || "Profile photo"}
          className="w-full h-full object-cover rounded-full"
        />
      );
    }

    return (
      <span className="w-full h-full rounded-full bg-primary/15 flex items-center justify-center text-primary">
        <svg
          className="w-9 h-9"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6v1H4v-1z" />
        </svg>
      </span>
    );
  };

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-6">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full ring-2 ring-primary/35 bg-base-100 p-1 shrink-0 overflow-hidden">
          {renderAvatar()}
        </div>

        <div className="text-center sm:text-left space-y-1 min-w-0">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content truncate">
            {name || "IdeaVault Member"}
          </h1>
          <p className="text-sm text-base-content/70 truncate">
            {user?.email || ""}
          </p>
          <p className="text-xs text-base-content/60 pt-1">
            Update your display name or profile photo anytime.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSaveProfile}
        className="rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 space-y-5"
      >
        <h2 className="font-display text-lg font-bold text-base-content">
          Edit Profile
        </h2>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Display Name</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="input input-bordered w-full pl-10 rounded-xl bg-base-100"
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Email</span>
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              readOnly
              value={user?.email || ""}
              className="input input-bordered w-full pl-10 rounded-xl bg-base-300/50 text-base-content/70 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text font-medium">Photo URL</span>
          </label>
          <div className="relative">
            <Camera className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="url"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="Leave empty for default human avatar"
              className="input input-bordered w-full pl-10 rounded-xl bg-base-100"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary rounded-xl gap-2 px-6"
          >
            <Check className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
