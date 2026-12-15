import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="rounded-2xl bg-base-200 border border-base-300 p-8">
          <h1 className="font-display text-3xl font-bold text-primary">
            Welcome to IdeaVault
          </h1>
          <p className="mt-2 text-base-content/75">
            Navbar and theme switcher are now live. Test the top-right moon/sun icon to toggle light and dark mode.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
