import { Router } from "express";
import {
  insertComment,
  getCommentsByMovie,
  getCommentsCollection,
  getAllComments,
} from "../models/commentsModel";
import { ObjectId } from "mongodb";

const router = Router();

// Add a comment
router.post("/", async (req, res) => {
  try {
    const { name, email, movie_id, text, date } = req.body;

    if (!name || !email || !movie_id || !text || !date) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await insertComment({
      name,
      email,
      movie_id: new ObjectId(movie_id),
      text,
      date: new Date(date),
    });

    res.status(201).json({ message: "Comment added", id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: "Failed to add comment" });
  }
});

// Get comments for a movie
router.get("/:movieId", async (req, res) => {
  try {
    const comments = await getCommentsByMovie(req.params.movieId);
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

router.get("/", async (req, res) => {
  try {
    const comments = await getAllComments();
    res.send(comments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

export default router;
