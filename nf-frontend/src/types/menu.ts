export interface MenuItem {
  name: string;
  quantity: string;
  notes?: string;
  preparation?: string;
}

export interface MealPlan {
  mealType: string; // "Breakfast", "Lunch", etc.
  items: MenuItem[];
}

export interface DayMenu {
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  meals: MealPlan[];
}

export interface WeeklyMenu {
  _id?: string;
  name: string;
  description?: string;
  isActive: boolean;
  validFrom: string;
  validUntil?: string | null;
  createdAt: string;
  updatedAt: string;
  days: DayMenu[];
}
