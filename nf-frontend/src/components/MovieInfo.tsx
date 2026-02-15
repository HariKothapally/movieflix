import { useEffect, useState } from "react";
import { api } from "../services/api";
import axios from "axios";
import type { Movie } from "../types/movies";
import type { Comment } from "../types/comment";
import "./MovieInfo.css";

interface MovieInfoProps {
  movie: Movie;
  onBack: () => void;
}

export default function MovieInfo({ movie, onBack }: MovieInfoProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.getComments(movie._id);
        setComments(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(`Failed to fetch comments: ${err.message}`);
        } else {
          setError("An unknown error occurred while fetching comments.");
        }
        console.error("Failed to fetch comments:", err);
      } finally {
        setLoading(false);
      }
    };

    if (movie._id) {
      fetchComments();
    }
  }, [movie._id]);

  const formatDate = (date: Date | string) => {
    if (!date) return "N/A";
    const d = new Date(date);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="movie-info-container">
      <button onClick={onBack} className="back-button">
        ← Back to Movies
      </button>

      {/* Movie Details */}
      <div className="movie-details">
        <div className="movie-header">
          <h1 className="movie-title">{movie.title}</h1>
          <div className="movie-meta">
            <span className="movie-year">{movie.year}</span>
            {movie.imdb?.rating && (
              <span className="movie-rating">★ {movie.imdb.rating}</span>
            )}
          </div>
        </div>

        <div className="movie-content">
          <div className="movie-left">
            {movie.poster && (
              <img src={movie.poster} alt={movie.title} className="movie-poster" />
            )}
          </div>

          <div className="movie-right">
            {movie.genres && movie.genres.length > 0 && (
              <div className="info-section">
                <h3>Genres</h3>
                <div className="genres-list">
                  {movie.genres.map((genre) => (
                    <span key={genre} className="genre-tag">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {movie.directors && movie.directors.length > 0 && (
              <div className="info-section">
                <h3>Directors</h3>
                <p>{movie.directors.join(", ")}</p>
              </div>
            )}

            {movie.cast && movie.cast.length > 0 && (
              <div className="info-section">
                <h3>Cast</h3>
                <p>{movie.cast.slice(0, 5).join(", ")}</p>
              </div>
            )}

            {movie.rated && (
              <div className="info-section">
                <h3>Rating</h3>
                <p className="rating-badge">{movie.rated}</p>
              </div>
            )}

            {movie.runtime && (
              <div className="info-section">
                <h3>Runtime</h3>
                <p>{movie.runtime} minutes</p>
              </div>
            )}

            {movie.languages && movie.languages.length > 0 && (
              <div className="info-section">
                <h3>Languages</h3>
                <p>{movie.languages.join(", ")}</p>
              </div>
            )}
          </div>
        </div>

        {movie.fullplot && (
          <div className="plot-section">
            <h3>Plot</h3>
            <p className="plot-text">{movie.fullplot}</p>
          </div>
        )}
      </div>

      {/* Comments Section */}
      <div className="comments-section">
        <h2 className="comments-title">
          Comments ({comments.length})
        </h2>

        {loading && <p className="loading-message">Loading comments...</p>}
        {error && <p className="error-message">Error: {error}</p>}

        {!loading && comments.length === 0 && (
          <p className="no-comments">No comments yet for this movie.</p>
        )}

        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment._id} className="comment-card">
              <div className="comment-header">
                <div className="comment-user-info">
                  <h4 className="comment-name">{comment.name}</h4>
                  <p className="comment-email">{comment.email}</p>
                </div>
                <span className="comment-date">{formatDate(comment.date)}</span>
              </div>
              <p className="comment-text">{comment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
