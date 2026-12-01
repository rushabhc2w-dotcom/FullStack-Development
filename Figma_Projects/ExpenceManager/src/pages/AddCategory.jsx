import { useState } from "react";

import {
  ArrowLeft,
  ShoppingCart,
  Utensils,
  Car,
  GraduationCap,
  Heart,
  House,
  Dumbbell,
  Coffee,
} from "lucide-react";

import "../styles/AddCategory.css";

function AddCategory({ categories, onSave, onCancel }) {
  const [categoryName, setCategoryName] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("food");
  const [selectedColor, setSelectedColor] = useState("#0c9e6b");
  const [error, setError] = useState("");

  const icons = [
    { name: "shopping", icon: ShoppingCart },
    { name: "food", icon: Utensils },
    { name: "travel", icon: Car },
    { name: "education", icon: GraduationCap },
    { name: "health", icon: Heart },
    { name: "home", icon: House },
    { name: "fitness", icon: Dumbbell },
    { name: "coffee", icon: Coffee },
  ];
  const colors = [
    "#0c9e6b",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#ef4444",
  ];
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!categoryName.trim()) {
      setError("Please enter category name");
      return;
    }
    const alreadyExists = categories.some(
      (category) =>
        category.title.toLowerCase() === categoryName.trim().toLowerCase(),
    );
    if (alreadyExists) {
      setError("Category already exists");
      return;
    }
    const selectedIconData = icons.find((item) => item.name === selectedIcon);

    const newCategory = {
      id: Date.now(),
      title: categoryName.trim(),
      icon: selectedIconData.icon,
      color: selectedColor,
      background: `${selectedColor}20`,
    };
    onSave(newCategory);
  };
  return (
    <div className="add-category-page">
      <button className="back-to-categories" onClick={onCancel}>
        <ArrowLeft size={16} />
        Back to Categories
      </button>
      <div className="add-category-heading">
        <h1>Add New Category</h1>
        <p>
          Define a new spending bucket to keep your scholarship and savings
          organized.
        </p>
      </div>
      <form action="" onSubmit={handleSubmit} className="add-category-form">
        <div className="add-category-fields">
          <div className="category-form-group">
            <label htmlFor="categoryName">Category Name</label>
            <input
              type="text"
              id="categoryName"
              placeholder="e.g., Monthly Subscriptions"
              value={categoryName}
              onChange={(e) => {
                setCategoryName(e.target.value);
                setError("");
              }}
            />
          </div>
          <div className="category-form-group">
            <label>Choose Icon</label>
            <div className="category-icon-options">
              {icons.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={item.name}
                    aria-pressed={selectedIcon === item.name}
                    className={`category-icon-option ${
                      selectedIcon === item.name ? "selected" : ""
                    }`}
                    onClick={() => setSelectedIcon(item.name)}
                  >
                    <Icon size={20} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="category-form-group">
            <label>Pck Category Color</label>

            <div className="category-color-options">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select color ${color}`}
                  aria-pressed={selectedColor === color}
                  className={`category-color-option ${
                    selectedColor === color ? "selected" : ""
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                />
              ))}
            </div>
          </div>
          {error && (
            <p className="category-form-error">{error}</p>
          )}
        </div>
        <div className="add-category-actions">
            <button type="submit" className="save-category-button">Create Category

            </button>
            <button
                type="button"
                className="cancel-category-button"
                onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default AddCategory;
