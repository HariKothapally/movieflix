import { useEffect, useState } from "react";
import { api } from "../services/api";
import axios from "axios";
import type { Theater } from "../types/theater";
import "./TheaterView.css";

export default function TheaterView() {
  const [theaters, setTheaters] = useState<Theater[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchCity, setSearchCity] = useState<string>("");
  const [searchState, setSearchState] = useState<string>("");

  useEffect(() => {
    const fetchTheaters = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.getTheaters();
        setTheaters(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(`Failed to fetch theaters: ${err.message}`);
        } else {
          setError("An unknown error occurred while fetching theaters.");
        }
        console.error("Failed to fetch theaters:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTheaters();
  }, []);

  const filteredTheaters = theaters.filter((theater) => {
    const city = theater.location.address.city.toLowerCase();
    const state = theater.location.address.state.toLowerCase();
    
    return (
      (searchCity === "" || city.includes(searchCity.toLowerCase())) &&
      (searchState === "" || state.includes(searchState.toLowerCase()))
    );
  });

  if (loading) return <p className="loading-message">Loading theaters...</p>;
  if (error) return <p className="error-message">Error: {error}</p>;

  return (
    <div className="theaters-container">
      <h1 className="theaters-header">Theaters</h1>

      {/* Search Filters */}
      <div className="search-section">
        <label className="search-label">
          City:
          <input
            type="text"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="search-input"
            placeholder="Search by city..."
          />
        </label>

        <label className="search-label">
          State:
          <input
            type="text"
            value={searchState}
            onChange={(e) => setSearchState(e.target.value)}
            className="search-input"
            placeholder="Search by state..."
          />
        </label>
      </div>

      {/* Theaters List */}
      <div className="theaters-grid">
        {filteredTheaters.map((theater) => (
          <div key={theater._id || theater.theaterId} className="theater-card">
            <div className="theater-id">Theater ID: {theater.theaterId}</div>
            <div className="theater-address">
              <h3 className="address-title">Location</h3>
              <p className="address-line"><strong>Street:</strong> {theater.location.address.street1}</p>
              {theater.location.address.street2 && (
                <p className="address-line"><strong>Street 2:</strong> {theater.location.address.street2}</p>
              )}
              <p className="address-line"><strong>City:</strong> {theater.location.address.city}</p>
              <p className="address-line"><strong>State:</strong> {theater.location.address.state}</p>
              <p className="address-line"><strong>Zip Code:</strong> {theater.location.address.zipcode}</p>
            </div>
            <div className="theater-coordinates">
              <p className="coordinates-text">
                <strong>Coordinates:</strong> {theater.location.geo.coordinates[1].toFixed(4)}, {theater.location.geo.coordinates[0].toFixed(4)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredTheaters.length === 0 && (
        <p className="no-results-message">No theaters match your search criteria.</p>
      )}
    </div>
  );
}
