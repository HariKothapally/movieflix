import { Router } from "express";
import { findUserByEmail, insertUser } from "../models/userModel";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/:email", authMiddleware, async (req, res) => {
  const user = await findUserByEmail(req.params.email);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

router.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await insertUser({ name, email, password });
    res.status(201).json({ message: "User created", id: result.insertedId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create user" });
  }
});

export default router;
