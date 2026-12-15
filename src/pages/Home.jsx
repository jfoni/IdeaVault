import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Lightbulb,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { ideaApi } from "../api/ideaApi";
import { useAuth } from "../context/AuthContext";

const BANNER_SLIDES = [
  {
    id: 1,
    badge: "Early Check",
    title: "Got an idea? See if people want it.",
    description:
      "Share your idea early, get honest feedback, and fix weak spots before coding.",
    ctaText: "Explore Ideas",
    ctaTo: "/ideas",
    secondaryText: "Post Idea",
    secondaryTo: "/add-idea",
    accentStat: "Test ideas early",
  },
  {
    id: 2,
    badge: "Real Talk",
    title: "Get feedback that actually helps.",
    description:
      "Talk about the real problem, current fixes, and what might go wrong.",
    ctaText: "Explore Ideas",
    ctaTo: "/ideas",
    secondaryText: "My Interactions",
    secondaryTo: "/my-interactions",
    accentStat: "Useful tips, not hype",
  },
  {
    id: 3,
    badge: "New Ideas",
    title: "See what others are building.",
    description:
      "Browse ideas across tools, health, and learning, and share your thoughts.",
    ctaText: "Explore Ideas",
    ctaTo: "/ideas",
    secondaryText: "Browse AI",
    secondaryTo: "/ideas?category=AI",
    accentStat: "Fresh ideas weekly",
  },
];

const FALLBACK_TRENDING_IDEAS = [
  {
    _id: "idea-101",
    title: "Quick Morning Check-In for Teams",
    category: "SaaS",
    summary: "Short daily updates instead of long calls.",
    upvotes: 64,
    commentsCount: 18,
    stage: "Prototype",
  },
  {
    _id: "idea-102",
    title: "Simple Clinic Bill & Lab Guide",
    category: "HealthTech",
    summary: "Explains bills and lab tests in plain words.",
    upvotes: 58,
    commentsCount: 14,
    stage: "Concept",
  },
  {
    _id: "idea-103",
    title: "Small Grants for Student Projects",
    category: "EdTech",
    summary: "Finds free credits and small funds for students.",
    upvotes: 52,
    commentsCount: 11,
    stage: "MVP Testing",
  },
  {
    _id: "idea-104",
    title: "Heat Alert for Fresh Food",
    category: "AgriTech",
    summary: "Warns sellers when produce gets too warm.",
    upvotes: 47,
    commentsCount: 9,
    stage: "Validation",
  },
  {
    _id: "idea-105",
    title: "Catch Broken APIs Before Launch",
    category: "DevTools",
    summary: "Spots bad payload changes before release.",
    upvotes: 43,
    commentsCount: 15,
    stage: "Beta",
  },
  {
    _id: "idea-106",
    title: "Borrow Tools & Gear Nearby",
    category: "Sustainability",
    summary: "Share rare tools with trusted neighbors.",
    upvotes: 39,
    commentsCount: 12,
    stage: "Concept",
  },
];

const VALIDATION_STEPS = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Share Your Idea",
    description: "State the problem, who has it, and your fix.",
  },
  {
    step: "02",
    icon: MessageSquare,
    title: "Get Honest Notes",
    description: "Hear what works and what feels tricky.",
  },
  {
    step: "03",
    icon: TrendingUp,
    title: "Refine Before Build",
    description: "Shape the idea early before spending time.",
  },
];

const FOUNDER_BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Clear, Focused Chat",
    description: "Keep feedback practical and easy to read.",
  },
  {
    icon: Users,
    title: "Fresh Perspectives",
    description: "Spot gaps you might miss on your own.",
  },
  {
    icon: Sparkles,
    title: "All Notes Together",
    description: "Track feedback and update ideas anytime.",
  },
];

const Home = () => {
  const { user } = useAuth();
  const [activeSlide, setActiveSlide] = useState(0);
  const [trendingIdeas, setTrendingIdeas] = useState(FALLBACK_TRENDING_IDEAS);

  useEffect(() => {
    let active = true;

    ideaApi
      .getTrending()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setTrendingIdeas(data.slice(0, 6));
        }
      })
      .catch(() => {
        // Keep fallback trending ideas if API is offline or empty
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleTrendingIdeas = trendingIdeas.slice(0, 6);

  const handlePrevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? BANNER_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) =>
      prev === BANNER_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const currentSlide = BANNER_SLIDES[activeSlide];

  return (
    <div className="space-y-16">
      {/* Banner Section */}
      <section
        aria-label="Featured Startup Highlights"
        className="relative overflow-hidden rounded-3xl bg-base-200 border border-base-300 p-6 sm:p-10 lg:p-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/15 text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentSlide.badge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-base-content leading-tight">
              {currentSlide.title}
            </h1>

            <p className="text-base sm:text-lg text-base-content/75 max-w-2xl leading-relaxed">
              {currentSlide.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to={currentSlide.ctaTo}
                className="btn btn-primary rounded-xl gap-2 px-6"
              >
                <span>{currentSlide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to={currentSlide.secondaryTo}
                className="btn btn-outline rounded-xl"
              >
                {currentSlide.secondaryText}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-base-100 border border-base-300 p-6 space-y-3 shadow-sm">
              <div className="flex items-center justify-between text-xs font-medium text-base-content/60">
                <span>
                  0{activeSlide + 1} / 0{BANNER_SLIDES.length}
                </span>
                <span className="badge badge-primary badge-outline badge-sm">
                  IdeaVault
                </span>
              </div>
              <p className="font-display text-lg font-bold text-base-content">
                {currentSlide.accentStat}
              </p>
              <p className="text-sm text-base-content/70 leading-relaxed">
                Share notes, ask questions, and test ideas early.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-base-300 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Banner slides"
          >
            {BANNER_SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-base-content/25 hover:bg-base-content/45"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous slide"
              className="btn btn-circle btn-sm btn-ghost border border-base-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next slide"
              className="btn btn-circle btn-sm btn-ghost border border-base-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Trending Ideas Section */}
      <section aria-labelledby="trending-ideas-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
              <Flame className="w-4 h-4" />
              <span>Trending Now</span>
            </div>
            <h2
              id="trending-ideas-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-base-content"
            >
              Trending Ideas
            </h2>
          </div>

          <Link
            to="/ideas"
            className="btn btn-ghost btn-sm text-primary gap-1.5 self-start sm:self-auto"
          >
            <span>See All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleTrendingIdeas.map((idea) => (
            <article
              key={idea._id}
              className="rounded-2xl bg-base-200/70 border border-base-300 p-6 flex flex-col justify-between gap-5 hover:border-primary/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge badge-primary badge-soft text-xs font-medium">
                    {idea.category}
                  </span>
                  <span className="text-xs font-medium text-base-content/60">
                    {idea.stage || "Concept"}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-base-content leading-snug">
                  {idea.title}
                </h3>

                <p className="text-sm text-base-content/75 leading-relaxed">
                  {idea.summary || idea.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-base-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-xs font-medium text-base-content/70">
                  <span className="inline-flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-primary" />
                    {idea.upvotes || 0} upvotes
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-secondary" />
                    {idea.commentsCount || 0}
                  </span>
                </div>

                <Link
                  to={`/ideas/${idea._id}`}
                  className="btn btn-primary btn-sm rounded-lg"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Extra Section 1: How It Works */}
      <section
        aria-labelledby="validation-workflow-heading"
        className="rounded-3xl bg-base-200/60 border border-base-300 p-6 sm:p-10 space-y-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
            How It Works
          </p>
          <h2
            id="validation-workflow-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-base-content"
          >
            Three Simple Steps
          </h2>
          <p className="mt-2 text-sm sm:text-base text-base-content/75">
            Post a quick note and get real feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALIDATION_STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="rounded-2xl bg-base-100 border border-base-300 p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="font-display text-sm font-bold text-base-content/40">
                  0{Number(step)}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-base-content">
                {title}
              </h3>
              <p className="text-sm text-base-content/75 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Extra Section 2: Why IdeaVault */}
      <section aria-labelledby="why-ideavault-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1.5">
              Why IdeaVault
            </p>
            <h2
              id="why-ideavault-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-base-content"
            >
              Made for Builders
            </h2>
          </div>

          <Link
            to={user ? "/add-idea" : "/register"}
            className="btn btn-secondary btn-sm rounded-lg self-start sm:self-auto"
          >
            {user ? "Post Idea" : "Join Now"}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FOUNDER_BENEFITS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl bg-base-200 border border-base-300 p-6 space-y-3"
            >
              <span className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-base-content">
                {title}
              </h3>
              <p className="text-sm text-base-content/75 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
