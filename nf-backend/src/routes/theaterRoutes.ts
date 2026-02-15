import { Router } from "express";
import {
  insertTheater,
  getTheaterById,
  getAllTheaters,
} from "../models/theaterModel";

const router = Router();

// Get all theaters
router.get("/", async (req, res) => {
  try {
    const theaters = await getAllTheaters();
    res.json(theaters);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch theaters" });
  }
});

// Get theater by ID
router.get("/:id", async (req, res) => {
  try {
    const theater = await getTheaterById(req.params.id);
    if (!theater) return res.status(404).json({ error: "Theater not found" });
    res.json(theater);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch theater" });
  }
});

// Insert a new theater
router.post("/", async (req, res) => {
  try {
    const result = await insertTheater(req.body);
    res.status(201).json({ message: "Theater added", id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: "Failed to add theater" });
  }
});

export default router;
