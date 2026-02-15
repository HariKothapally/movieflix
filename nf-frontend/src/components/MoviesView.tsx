import { useEffect, useState } from "react";
import { api } from "../services/api";
import axios from "axios";
import type { Movie } from "../types/movies";
import MovieInfo from "./MovieInfo";
import "./MoviesView.css";

export default function MoviesView() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [year, setYear] = useState<number | "">(1998);
  const [genre, setGenre] = useState<string>();
  const [rating, setRating] = useState<number | "">(5);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // New state to trigger the fetch
  const [applyFilters, setApplyFilters] = useState(0); // Use a number to trigger effect on increment

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.getMoviesFiltered({
          year: year === "" ? undefined : year,
          genres: genre,
          minRating: rating === "" ? undefined : rating,
        });
        setMovies(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(`Failed to fetch movies: ${err.message}`);
        } else {
          setError("An unknown error occurred while fetching movies.");
        }
        console.error("Failed to fetch movies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [applyFilters]); // Now useEffect only runs when applyFilters changes

  if (loading) return <p className="loading-message">Loading movies...</p>;
  if (error) return <p className="error-message">Error: {error}</p>;

  // Show movie info component if a movie is selected
  if (selectedMovie) {
    return (
      <MovieInfo movie={selectedMovie} onBack={() => setSelectedMovie(null)} />
    );
  }

  return (
    <div className="movies-container">
      <h1 className="movies-header">Movies Library</h1>

      {/* Filters */}
      <div className="filters-section">
        <label className="filter-label">
          Year:
          <input
            type="number"
            value={year}
            onChange={(e) =>
              setYear(e.target.value ? parseInt(e.target.value) : "")
            }
            className="filter-input"
          />
        </label>

        <label className="filter-label">
          Genre:
          <input
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="filter-input"
          />
        </label>

        <label className="filter-label">
          Min Rating:
          <input
            type="number"
            step="0.1"
            value={rating}
            onChange={(e) =>
              setRating(e.target.value ? parseFloat(e.target.value) : "")
            }
            className="filter-input"
          />
        </label>

        {/* New Filter Button */}
        <button
          onClick={() => setApplyFilters((prev) => prev + 1)} // Increment to trigger useEffect
          className="filter-button"
          style={{ marginLeft: "10px", padding: "8px 15px", cursor: "pointer" }}
        >
          Apply Filters
        </button>
      </div>

      {/* Movies Table */}
      <table className="movies-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Year</th>
            <th>Genre</th>
            <th>Rating</th>
            <th>Cast</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <tr
              key={movie._id || movie.title}
              onClick={() => setSelectedMovie(movie)}
              className="clickable-row"
            >
              <td>{movie.title}</td>
              <td>{movie.year}</td>
              <td>{(movie.genres || []).join(", ")}</td>
              <td>{movie.imdb?.rating || "N/A"}</td>
              <td>{(movie.cast || []).slice(0, 5).join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {movies.length === 0 && (
        <p className="no-results-message">No movies match your filters.</p>
      )}
    </div>
  );
}
