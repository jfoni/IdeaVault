import { Link } from "react-router-dom";
import { ArrowRight, Lightbulb, MessageSquare } from "lucide-react";

const Home = () => {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl bg-base-200 border border-base-300 p-8 sm:p-12">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-primary/15 text-primary mb-4">
          <Lightbulb className="w-3.5 h-3.5" />
          Startup Idea Validation &amp; Community Hub
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-base-content max-w-3xl">
          Share bold startup ideas and validate them with real feedback.
        </h1>
        <p className="mt-4 text-base text-base-content/75 max-w-2xl leading-relaxed">
          Discover emerging concepts, join thoughtful discussions, and shape early-stage ideas together before building full scale.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link to="/ideas" className="btn btn-primary rounded-xl gap-2">
            Explore Ideas
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/add-idea" className="btn btn-outline rounded-xl gap-2">
            <MessageSquare className="w-4 h-4" />
            Submit an Idea
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
