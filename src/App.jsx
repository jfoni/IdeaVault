import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-2xl bg-base-200 border border-base-300 p-8">
          <h1 className="font-display text-3xl font-bold text-primary">
            Welcome to IdeaVault
          </h1>
          <p className="mt-2 text-base-content/75">
            Navbar and Footer layout are now active. Next, we will set up dynamic routing and pages.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
