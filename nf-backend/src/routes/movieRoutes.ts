import { Router } from "express";
import {
  insertMovie,
  getMovieById,
  getAllMovies,
  getFilteredMovies,
} from "../models/movieModel";

const router = Router();

// Get all movies (limited)
router.get("/", async (req, res) => {
  try {
    const movies = await getAllMovies();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

// Get Movie by Filter (year, genre, rating)
router.get("/filter", async (req, res) => {
  try {
    const { year, genres, minRating } = req.query;

    const movies = await getFilteredMovies(
      year as string,
      genres as string,
      minRating ? parseFloat(minRating as string) : undefined,
    );
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movies by filter" });
  }
});

// Get movie by ID
router.get("/:id", async (req, res) => {
  try {
    const movie = await getMovieById(req.params.id);
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movie" });
  }
});

// Insert a new movie
router.post("/", async (req, res) => {
  try {
    const result = await insertMovie(req.body);
    res.status(201).json({ message: "Movie added", id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: "Failed to add movie" });
  }
});

export default router;
