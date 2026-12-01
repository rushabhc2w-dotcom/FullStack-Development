import {
  Utensils,
  Bus,
  GraduationCap,
  CirclePlus,
  Plus,
  LayoutGrid,
} from "lucide-react";
import AddCategory from "./AddCategory";

import "../styles/Categories.css";
import { useState } from "react";

function Categories({ expenses }) {
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [categories, setCategories] = useState([
    {
      id: 1,
      title: "Food & Dining",
      icon: Utensils,
      color: "#ea580c",
      background: "#ffebd2",
    },
    {
      id: 2,
      title: "Travel",
      icon:Bus,
      color: "#2563eb",
      background: "#dbeafe",
    },
    {
      id: 3,
      title: "Tuition & Fees",
      icon: GraduationCap,
      color: "#9333ea",
      background: "#f3e8ff",
    },
  ]);
  const countTransactions = (category) => {
    return expenses.filter(
      (expense) => expense.category === category && expense.type === "expense",
    ).length;
  };
  const handleAddCategory = () => {
    setShowAddCategory(true);
  };

  // Save newly created category
  const handleSaveCategory = (newCategory) => {
    setCategories((previousCategories) => [
      ...previousCategories,
      newCategory,
    ]);

    setShowAddCategory(false);
  };

  // Return to Categories page
  const handleCancelCategory = () => {
    setShowAddCategory(false);
  };
  // Display Add Category page
    if (showAddCategory) {
      return (
        <AddCategory
          categories={categories}
          onSave={handleSaveCategory}
          onCancel={handleCancelCategory}
        />
      );
    }

  return (
    <div className="categories-page">
      <div className="categories-page-header">
        <div>
          <h1>Categories</h1>
          <p>Organize your spending habits efficiently.</p>
        </div>
        <button className="add-category-button" onClick={handleAddCategory}>
          <CirclePlus size={18} />
          Add New Category
        </button>
      </div>
      <div className="category-card-container">
        <div className="category-cards">
        {categories.map((category) => {
          const Icon = category.icon;
          const count = countTransactions(category.title);
          return (
            <div className="category-card" key={category.id}>
              <div
                className="category-card-icon"
                style={{
                  color: category.color,
                  backgroundColor: category.background,
                }}
              >
                <Icon size={22} />
              </div>
              <h3>{category.title}</h3>
              <div className="category-card-info">
                <span className="category-type">Expense</span>
                <span className="category-transaction-count">
                  {count} {count === 1 ? "Transaction" : "Transactions"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      </div>
      <button className="create-category-card" onClick={handleAddCategory}>
        <div className="create-category-icon">
            <Plus size={24}/>
        </div>

        <span>Create Category</span>
      </button>
    </div>
  );
}
export default Categories;
