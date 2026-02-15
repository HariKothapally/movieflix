import { useEffect, useState } from "react";
import { api } from "../services/api";
import axios from "axios";
import type { WeeklyMenu } from "../types/menu"; // type-only import
import { ItemDetailsModal } from "./ItemDetailsModal";
import "./ActiveMenu.css";

// Helper: map numeric dayOfWeek to weekday name
const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function getDayName(dayOfWeek: number): string {
  return dayNames[dayOfWeek] || `Day ${dayOfWeek}`;
}

// Save new menu to backend
async function saveMenu(newMenu: WeeklyMenu) {
  const response = await api.createMenu(newMenu);
  return response.data;
}

// Component to save current menu as new active menu
function MenuSaver({ currentMenu }: { currentMenu: WeeklyMenu }) {
  const [name, setName] = useState(currentMenu.name);

  const handleSave = async () => {
    const newMenu: WeeklyMenu = {
      ...currentMenu,
      _id: undefined,
      name,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await saveMenu(newMenu);
      alert("New active menu created!");
    } catch (err) {
      console.error("Failed to save new menu:", err);
      alert("Failed to save new active menu");
    }
  };

  return (
    <div className="menu-saver">
      <h3>Save Current Menu as New Active Menu</h3>
      <div className="menu-saver-form">
        <label htmlFor="newMenuName" className="menu-saver-label">New Menu Name:</label>
        <input
          id="newMenuName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="menu-saver-input"
        />
        <button
          onClick={handleSave}
          className="menu-saver-button"
        >
          Save as New Active Menu
        </button>
      </div>
    </div>
  );
}

export default function ActiveMenu() {
  const [menu, setMenu] = useState<WeeklyMenu | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editableMenu, setEditableMenu] = useState<WeeklyMenu | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItem, setSelectedItem] = useState<{ dayIndex: number; mealType: string; item: any; day: string } | null>(null);

  useEffect(() => {
    const fetchActiveMenu = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.getActiveMenu();
        setMenu(response.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          setError(`Failed to fetch menu: ${err.message}`);
        } else {
          setError("An unknown error occurred while fetching the menu.");
        }
        console.error("Failed to fetch active menu:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchActiveMenu();
  }, []);

  // Update editableMenu when the fetched 'menu' changes
  useEffect(() => {
    if (menu) {
      setEditableMenu(menu);
    }
  }, [menu]);

  if (loading) return <p className="loading-message">Loading active menu...</p>;
  if (error) return <p className="error-message">Error: {error}</p>;
  if (!menu) return <p className="no-menu-message">No active menu found. Please create one.</p>;

  const handleItemChange = (
    dayIndex: number,
    mealIndex: number,
    itemIndex: number,
    field: "name" | "quantity" | "preparation" | "notes",
    value: string,
  ) => {
    if (!editableMenu) return;

    const updated = { ...editableMenu };
    updated.days[dayIndex].meals[mealIndex].items[itemIndex][field] = value;
    setEditableMenu(updated);
  };

  const handleSaveChanges = async () => {
    if (!editableMenu) return;

    try {
      // Create new menu without _id for posting
      const newMenu: WeeklyMenu = {
        ...editableMenu,
        _id: undefined,
        isActive: true,
        updatedAt: new Date().toISOString(),
      };

      await api.createMenu(newMenu);
      setMenu(editableMenu);
      setIsEditing(false);
      alert("Menu saved successfully as new version!");
    } catch (err) {
      console.error("Failed to save menu:", err);
      alert("Failed to save changes");
    }
  };

  const handleCancel = () => {
    if (menu) {
      setEditableMenu(menu);
      setIsEditing(false);
    }
  };

  // Get all unique meal types for column headers, with Dinner at the end
  const getAllMealTypes = (): string[] => {
    const mealTypes = new Set<string>();
    if (editableMenu) {
      editableMenu.days.forEach(day => {
        day.meals.forEach(meal => {
          mealTypes.add(meal.mealType);
        });
      });
    }
    const sorted = Array.from(mealTypes).sort();
    // Move Dinner to the end
    const dinnerIndex = sorted.indexOf('Dinner');
    if (dinnerIndex > -1) {
      sorted.splice(dinnerIndex, 1);
      sorted.push('Dinner');
    }
    return sorted;
  };

  if (!editableMenu) {
    return <p>No menu data available.</p>;
  }

  const mealTypes = getAllMealTypes();

  // Helper function to get meals for a specific day and meal type
  const getMealForDayAndType = (dayIndex: number, mealType: string) => {
    const day = editableMenu.days[dayIndex];
    return day.meals.find(m => m.mealType === mealType);
  };

  return (
    <>
      <ItemDetailsModal
        item={selectedItem?.item || null}
        mealType={selectedItem?.mealType || ""}
        day={selectedItem?.day || ""}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        isEditing={isEditing}
        onSave={
          isEditing
            ? (updatedItem) => {
                if (!selectedItem) return;
                handleItemChange(
                  selectedItem.dayIndex,
                  editableMenu?.days[selectedItem.dayIndex].meals.findIndex(
                    (m) => m.mealType === selectedItem.mealType
                  ) || 0,
                  editableMenu?.days[selectedItem.dayIndex].meals
                    .find((m) => m.mealType === selectedItem.mealType)
                    ?.items.findIndex((i) => i.name === selectedItem.item.name) || 0,
                  "name",
                  updatedItem.name
                );
              }
            : undefined
        }
      />

      <div className="active-menu-container">
        <h1 className="active-menu-header">Current Active Weekly Food Menu</h1>
        <h2 className="active-menu-header">{editableMenu.name}</h2>
        <p className="active-menu-description">{editableMenu.description}</p>

        <div className="button-container">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-success"
            >
              Edit Menu
            </button>
          ) : (
            <div className="button-actions">
              <button
                onClick={handleSaveChanges}
                className="btn btn-success"
              >
                Save Changes
              </button>
              <button
                onClick={handleCancel}
                className="btn btn-danger"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Desktop View: Pivot Table */}
        <div className="menu-table-wrapper">
          <table className="table menu-pivot-table">
            <thead>
              <tr>
                <th className="day-column-header">Day</th>
                {mealTypes.map((mealType) => (
                  <th key={mealType} className="meal-type-column-header">
                    {mealType}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {editableMenu.days.map((day, dayIndex) => (
                <tr key={day.dayOfWeek}>
                  <td className="day-cell">
                    <strong>{getDayName(day.dayOfWeek)}</strong>
                  </td>
                  {mealTypes.map((mealType) => {
                    const meal = getMealForDayAndType(dayIndex, mealType);
                    const mealIndex = editableMenu.days[dayIndex].meals.findIndex(
                      (m) => m.mealType === mealType
                    );
                    return (
                      <td key={`${day.dayOfWeek}-${mealType}`} className="meal-items-cell">
                        {meal && meal.items.length > 0 ? (
                          <div className="meal-items-list">
                            {meal.items.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                className={`meal-item ${isEditing ? "editable" : "clickable"}`}
                                onClick={() => {
                                  if (!isEditing) {
                                    setSelectedItem({
                                      dayIndex,
                                      mealType,
                                      item,
                                      day: getDayName(day.dayOfWeek),
                                    });
                                  }
                                }}
                              >
                                {isEditing ? (
                                  <div className="edit-inputs">
                                    <input
                                      type="text"
                                      value={item.name}
                                      onChange={(e) =>
                                        handleItemChange(
                                          dayIndex,
                                          mealIndex,
                                          itemIndex,
                                          "name",
                                          e.target.value
                                        )
                                      }
                                      placeholder="Item name"
                                      className="input-field edit-input"
                                    />
                                    <input
                                      type="text"
                                      value={item.quantity}
                                      onChange={(e) =>
                                        handleItemChange(
                                          dayIndex,
                                          mealIndex,
                                          itemIndex,
                                          "quantity",
                                          e.target.value
                                        )
                                      }
                                      placeholder="Quantity"
                                      className="input-field edit-input"
                                    />
                                    <textarea
                                      value={item.preparation || item.notes || ""}
                                      onChange={(e) =>
                                        handleItemChange(
                                          dayIndex,
                                          mealIndex,
                                          itemIndex,
                                          "preparation",
                                          e.target.value
                                        )
                                      }
                                      placeholder="Prep notes"
                                      className="input-field edit-input edit-textarea"
                                    />
                                  </div>
                                ) : (
                                  <>
                                    <div className="item-name">{item.name}</div>
                                    <div className="item-quantity">{item.quantity}</div>
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="no-items">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View: Cards */}
        <div className="mobile-menu-view">
          {editableMenu.days.map((day, dayIndex) => (
            <div key={day.dayOfWeek} className="day-card">
              <div className="day-card-header">
                <h3 className="day-card-title">{getDayName(day.dayOfWeek)}</h3>
              </div>
              <div className="day-card-content">
                {mealTypes.map((mealType) => {
                  const meal = getMealForDayAndType(dayIndex, mealType);
                  const mealIndex = editableMenu.days[dayIndex].meals.findIndex(
                    (m) => m.mealType === mealType
                  );
                  return (
                    <div key={`${day.dayOfWeek}-${mealType}`} className="meal-section">
                      <h4 className="meal-type-title">{mealType}</h4>
                      {meal && meal.items.length > 0 ? (
                        <div className="meal-items-list-mobile">
                          {meal.items.map((item, itemIndex) => (
                            <div
                              key={itemIndex}
                              className={`meal-item-mobile ${isEditing ? "editable" : "clickable"}`}
                              onClick={() => {
                                if (!isEditing) {
                                  setSelectedItem({
                                    dayIndex,
                                    mealType,
                                    item,
                                    day: getDayName(day.dayOfWeek),
                                  });
                                }
                              }}
                            >
                              {isEditing ? (
                                <div className="edit-inputs">
                                  <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) =>
                                      handleItemChange(
                                        dayIndex,
                                        mealIndex,
                                        itemIndex,
                                        "name",
                                        e.target.value
                                      )
                                    }
                                    placeholder="Item name"
                                    className="input-field edit-input"
                                  />
                                  <input
                                    type="text"
                                    value={item.quantity}
                                    onChange={(e) =>
                                      handleItemChange(
                                        dayIndex,
                                        mealIndex,
                                        itemIndex,
                                        "quantity",
                                        e.target.value
                                      )
                                    }
                                    placeholder="Quantity"
                                    className="input-field edit-input"
                                  />
                                  <textarea
                                    value={item.preparation || item.notes || ""}
                                    onChange={(e) =>
                                      handleItemChange(
                                        dayIndex,
                                        mealIndex,
                                        itemIndex,
                                        "preparation",
                                        e.target.value
                                      )
                                    }
                                    placeholder="Prep notes"
                                    className="input-field edit-input edit-textarea"
                                  />
                                </div>
                              ) : (
                                <>
                                  <div className="item-name">{item.name}</div>
                                  <div className="item-quantity">{item.quantity}</div>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="no-items-mobile">No items scheduled</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <hr className="hr-separator" />
        {editableMenu && <MenuSaver currentMenu={editableMenu} />}
      </div>
    </>
  );
}
