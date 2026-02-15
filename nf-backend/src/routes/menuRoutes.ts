import { Router } from "express";
import {
  insertWeeklyMenu,
  getAllMenus,
  getActiveMenu,
  getMenuById,
} from "../models/menuModel";

const router = Router();

// Get all menus
router.get("/", async (req, res) => {
  try {
    const menus = await getAllMenus();
    res.json(menus);
  } catch {
    res.status(500).json({ error: "Failed to fetch menus" });
  }
});

// Get active menu
router.get("/active", async (req, res) => {
  try {
    const menu = await getActiveMenu();
    if (!menu) return res.status(404).json({ error: "No active menu found" });
    res.json(menu);
  } catch {
    res.status(500).json({ error: "Failed to fetch active menu" });
  }
});

// Get menu by ID
router.get("/:id", async (req, res) => {
  try {
    const menu = await getMenuById(req.params.id);
    if (!menu) return res.status(404).json({ error: "Menu not found" });
    res.json(menu);
  } catch {
    res.status(500).json({ error: "Failed to fetch menu" });
  }
});

// Insert new menu (auto-deactivates old active one)
router.post("/", async (req, res) => {
  try {
    const result = await insertWeeklyMenu(req.body);
    res.status(201).json({ message: "Menu added", id: result.insertedId });
  } catch {
    res.status(500).json({ error: "Failed to add menu" });
  }
});

export default router;
