import { ObjectId } from "mongodb";
import { connectDB } from "../db/connection";

// Enums
export enum MealType {
  Breakfast = "Breakfast",
  Lunch = "Lunch",
  Snacks = "Snacks",
  Dinner = "Dinner",
}

export enum DayOfWeek {
  Sunday = 0,
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
}

// Interfaces
export interface MenuItem {
  name: string;
  quantity: string;
  notes?: string;
  preparation?: string;
}

export interface MealPlan {
  mealType: MealType;
  items: MenuItem[];
}

export interface DayMenu {
  dayOfWeek: DayOfWeek;
  meals: MealPlan[];
}

export interface WeeklyMenu {
  _id?: ObjectId;
  name: string;
  description?: string;
  isActive: boolean;
  validFrom: Date;
  validUntil?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  days: DayMenu[];
}

// MongoDB Access
export const getMenuCollection = async () => {
  const db = await connectDB();
  return db.collection<WeeklyMenu>("menus");
};

// Insert new weekly menu, ensuring only one active
export const insertWeeklyMenu = async (menu: WeeklyMenu) => {
  const menus = await getMenuCollection();

  if (menu.isActive) {
    // Deactivate any currently active menu
    await menus.updateMany({ isActive: true }, { $set: { isActive: false } });
  }

  return menus.insertOne(menu);
};

// Get the single active menu
export const getActiveMenu = async () => {
  const menus = await getMenuCollection();
  return menus.findOne({ isActive: true });
};

// Get all menus
export const getAllMenus = async () => {
  const menus = await getMenuCollection();
  return menus.find({}).toArray();
};

// Get menu by ID
export const getMenuById = async (id: string) => {
  const menus = await getMenuCollection();
  return menus.findOne({ _id: new ObjectId(id) });
};
