import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const getAuthErrorMessage = (code, fallback) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Invalid email or password.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please try again later.";
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed.";
    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";
    default:
      return fallback || "Authentication failed. Please try again.";
  }
};

const Login = () => {
  const { loginUser, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await loginUser(email, password);
      toast.success("Logged in successfully");
      navigate(destination, { replace: true });
    } catch (err) {
      toast.error(getAuthErrorMessage(err?.code, err?.message));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    try {
      await loginWithGoogle();
      toast.success("Logged in with Google");
      navigate(destination, { replace: true });
    } catch (err) {
      toast.error(getAuthErrorMessage(err?.code, err?.message));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgetPasswordUI = () => {
    toast("Password reset option is UI only.", { icon: "ℹ️" });
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-8">
      <div className="w-full max-w-md rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-base-content">
            Login
          </h1>
          <p className="text-sm text-base-content/70">
            Sign in to your IdeaVault account.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Email</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input input-bordered w-full pl-10 rounded-xl bg-base-100"
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium">Password</span>
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input input-bordered w-full pl-10 pr-10 rounded-xl bg-base-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Toggle password visibility"
                className="btn btn-ghost btn-xs btn-circle absolute right-2.5 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex justify-end pt-1.5">
              <button
                type="button"
                onClick={handleForgetPasswordUI}
                className="text-xs font-medium text-primary hover:underline"
              >
                Forget Password
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full rounded-xl"
          >
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="divider text-xs text-base-content/50">OR</div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={submitting}
          className="btn btn-outline w-full rounded-xl gap-2.5 bg-base-100"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.24 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.26C.46 8.21 0 10.05 0 12s.46 3.79 1.26 5.38l4.02-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.24 2.7 1.26 6.62l4.02 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <p className="text-center text-sm text-base-content/75">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            state={{ from: location.state?.from }}
            className="font-semibold text-primary hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
