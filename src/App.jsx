import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import DestinationList from "./components/DestinationList";
import initialDestinations from "./data/destinations";
import "./App.css";

function App() {
  const [showDestinations, setShowDestinations] = useState(true);
  const [destinations, setDestinations] = useState(initialDestinations);

  const handleToggleAvailability = (id) => {
    setDestinations((prev) =>
      prev.map((dest) =>
        dest.id === id ? { ...dest, available: !dest.available } : dest
      )
    );
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="controls">
          <button
            className="btn show-btn"
            onClick={() => setShowDestinations(true)}
          >
            Show Destinations
          </button>
          <button
            className="btn hide-btn"
            onClick={() => setShowDestinations(false)}
          >
            Hide Destinations
          </button>
        </div>

        {showDestinations && (
          <DestinationList
            destinations={destinations}
            onToggleAvailability={handleToggleAvailability}
          />
        )}

        {!showDestinations && (
          <p className="hidden-message">
            Destinations are hidden. Click "Show Destinations" to view them.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
