import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-[65vh] flex items-center justify-center py-10">
      <div className="max-w-md w-full rounded-3xl bg-base-200 border border-base-300 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mx-auto">
          <Compass className="w-6 h-6" />
        </div>
        <p className="font-display text-4xl font-bold text-primary">404</p>
        <h1 className="font-display text-2xl font-bold text-base-content">
          Page Not Found
        </h1>
        <p className="text-sm text-base-content/75">
          This page doesn&apos;t exist or may have moved.
        </p>
        <div className="pt-2">
          <Link to="/" className="btn btn-primary rounded-xl px-6">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
