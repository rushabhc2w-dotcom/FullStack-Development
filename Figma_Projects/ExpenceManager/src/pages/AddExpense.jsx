import { Wallet, Check, Lightbulb } from "lucide-react";

import "../styles/AddExpense.css";
import { useState } from "react";

function AddExpense({ onSave, onCancel, editingExpense }) {
  const [title, setTitle] = useState(editingExpense?.title || "");

  const [amount, setAmount] = useState(editingExpense?.amount || "");
  const [category, setCategory] = useState(editingExpense?.category || "");

  const [description, setDescription] = useState(
    editingExpense?.description || "",
  );

  const [error, setError] = useState("");

  const categories = [
    "Food & Dining",
    "Travel",
    "Tuition & Fees",
    "Entertainment",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter expense title");
      return;
    }

    if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (!category) {
      setError("Please select a category");
      return;
    }

    const today = new Date();

    const currentDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    const newExpense = {
      id: editingExpense?.id || Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category: category,
      description: description.trim(),
      date: editingExpense?.date || currentDate,
      type: editingExpense?.type || "expense",
    };
    setError("");
    onSave(newExpense);
  };
  return (
    <div className="expense-main-page">
      <div className="add-expense-page">
        <div className="add-expense-card">
          <div className="add-expense-header">
            <div>
              <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>
              <p>
                Keep track of your academic and personal spending to stay on
                budget.
              </p>
            </div>
          </div>
          <form className="add-expense-form" onSubmit={handleSubmit}>
            <div className="expense-form-group">
              <label htmlFor="expense-title">Expense Title</label>
              <input
                type="text"
                id="expense-title"
                placeholder="e.g.College lunch"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="expense-form-group">
              <label htmlFor="expense-amount">Amount (₹)</label>
              <div className="amount-input">
                <span>₹</span>
                <input
                  type="number"
                  id="expense-amount"
                  placeholder="0.00"
                  min="0"
                  step="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="expense-form-group">
              <label htmlFor="expense-category">Category</label>

              <select
                id="expense-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>

                {categories.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
                {editingExpense?.type === "income" && (
                  <option value="Income">Income</option>
                )}
              </select>
            </div>

            <div className="expense-form-group">
              <label htmlFor="expense-description">
                Description
                <span className="optional-text">(optional)</span>
              </label>
              <textarea
                id="expense-description"
                placeholder="Enter additional details..."
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            {error && <p className="expense-form-error">{error}</p>}

            <div className="expense-form-actions">
              <button className="save-expense-button" type="submit">
                <Check size={18} />
                {editingExpense ? "Update Expense" : "Save Expense"}
              </button>

              <button
                className="cancel-expense-button"
                type="button"
                onClick={onCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
        <div className="expense-pro-tip">
          <Lightbulb size={22} />
          <div>
            <h4>Pro Tip</h4>
            <p>
              Recording your expenses regularly helps you understand your
              spending habits and manage your budget better.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddExpense;
