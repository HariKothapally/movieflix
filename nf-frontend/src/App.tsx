import { useState } from "react";
import "./debug"; // Enable cache debugging
import "./theme.css";
import "./App.css";
import ActiveMenu from "./components/ActiveMenu";
import MoviesView from "./components/MoviesView";
import TheaterView from "./components/TheaterView";

function App() {
  const [activeTab, setActiveTab] = useState<"home" | "menu" | "movies" | "theaters">("home");

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">Mflix Entertainment Info System</h1>
      </header>

      {/* Navigation Tabs */}
      <nav className="app-nav">
        <button
          className={`nav-tab ${activeTab === "home" ? "active" : ""}`}
          onClick={() => setActiveTab("home")}
        >
          Home
        </button>
        <button
          className={`nav-tab ${activeTab === "movies" ? "active" : ""}`}
          onClick={() => setActiveTab("movies")}
        >
          Movies
        </button>
        <button
          className={`nav-tab ${activeTab === "theaters" ? "active" : ""}`}
          onClick={() => setActiveTab("theaters")}
        >
          Theaters
        </button>
        <button
          className={`nav-tab nav-tab-right ${activeTab === "menu" ? "active" : ""}`}
          onClick={() => setActiveTab("menu")}
        >
          Food Menu
        </button>
      </nav>

      {/* Content */}
      <main className="app-content">
        {activeTab === "home" && (
          <div className="home-container">
            <section className="welcome-section">
              <h2 className="welcome-title">Welcome to mflix Info System</h2>
              <p className="welcome-subtitle">Know your entertainment ecosystem with ease</p>
            </section>

            <section className="features-grid">


              <div className="feature-card">
                <div className="feature-icon">🎬</div>
                <h3 className="feature-title">Movies</h3>
                <p className="feature-description">Browse, search, and manage your movie collection with detailed information and ratings</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🎭</div>
                <h3 className="feature-title">Theaters</h3>
                <p className="feature-description">Find and explore theaters in different locations with address and coordinate information</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">⭐</div>
                <h3 className="feature-title">User Reviews</h3>
                <p className="feature-description">Read comments and reviews from other users to make informed decisions</p>
              </div>
            </section>
              <div className="feature-card">
                <div className="feature-icon">📅</div>
                <h3 className="feature-title">Food Menu</h3>
                <p className="feature-description">Plan and manage your weekly meal schedule with different meal types for each day</p>
              </div>
            <section className="cta-section">
              <h3 className="cta-title">Get Started</h3>
              <p className="cta-description">Choose a section above to begin managing your entertainment system</p>
            </section>
          </div>
        )}
        {activeTab === "menu" && <ActiveMenu />}
        {activeTab === "movies" && <MoviesView />}
        {activeTab === "theaters" && <TheaterView />}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>&copy; 2026 Movie Entertainment System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
