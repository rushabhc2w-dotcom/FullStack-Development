import {
  Search,
  Download,
  CirclePlus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import TransactionTable from "../components/TransactionTable";

import "../styles/Transactions.css";
import { useState } from "react";

function Transactions({ expenses, search, onEdit, onDelete, setActivePage }) {
  const [localSearch, setLocalSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("Last 30 Days");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const categories = [
    "All Categories",
    "Food & Dining",
    "Travel",
    "Tuition & Fees",
    "Entertainment",
    "Income",
  ];

  const matchesDate = (date) => {
    const expenseDate = new Date(date.trim() + "T00:00:00");
    const today = new Date();
    if (dateFilter === "Last 30 Days") {
      const previousDate = new Date();
      previousDate.setHours(0, 0, 0, 0);
      previousDate.setDate(previousDate.getDate() - 29);
      return expenseDate >= previousDate && expenseDate <= today;
    }

    if (dateFilter === "Last 7 Days") {
      const previousDate = new Date();
      previousDate.setHours(0, 0, 0, 0);
      previousDate.setDate(previousDate.getDate() - 6);
      return expenseDate >= previousDate && expenseDate <= today;
    }

    if (dateFilter === "This Month") {
      return (
        expenseDate.getMonth() === today.getMonth() &&
        expenseDate.getFullYear() === today.getFullYear()
      );
    }
    if (dateFilter === "This Year") {
      return expenseDate.getFullYear() === today.getFullYear();
    }
    return true;
  };

  const filteredExpenses = expenses
    .filter((expense) => {
      const searchText = `${expense.title}
        ${expense.category}
        ${expense.description || ""}
        `.toLowerCase();

      const matchesSearch =
        searchText.includes(localSearch.toLocaleLowerCase().trim()) &&
        searchText.includes(search.toLowerCase().trim());

      const matchesCategory =
        selectedCategory === "All Categories" ||
        expense.category === selectedCategory;
      return matchesSearch && matchesCategory && matchesDate(expense.date);
    })
    .sort((a, b) => b.date.trim().localeCompare(a.date.trim()));

  const totalPages = Math.max(
    1,
    Math.ceil(filteredExpenses.length / itemsPerPage),
  );
  const activePage = Math.min(currentPage, totalPages);
  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentExpenses = filteredExpenses.slice(startIndex, endIndex);

  const handleDownloadCSV = () => {
    const headers = [
      "Date",
      "Title",
      "Category",
      "Amount",
      "Type",
      "Description",
    ];
    const rows = filteredExpenses.map((expense) => [
      expense.date.trim(),
      expense.title,
      expense.category,
      expense.amount,
      expense.type,
      expense.description || "",
    ]);
    const escapeCSV = (value) => {
      let text = String(value ?? "");
      if (typeof value === "string" && /^[\s]*[=+\-@]|^[\t\r\n]/.test(text)) {
        text = "'" + text;
      }
      return `"${text.replace(/"/g, '""')}"`;
    };

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF", csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "transactions.csv";

    document.body.appendChild(link);

    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="transactions-page">
      <div className="transactions-page-header">
        <div>
          <h1>Transactions</h1>
          <p>View and manage your detailed spending history.</p>
        </div>
        <button
          className="add-new-expense-button"
          onClick={() => setActivePage("Add Expense")}
        >
          <CirclePlus size={18} />
          Add New Expense
        </button>
      </div>
      <section className="transactions-filters">
        <div className="transaction-filter-group search-group">
          <label htmlFor="transaction-search">Search Merchant or Note</label>
          <div className="transaction-search">
            <Search size={17} />
            <input
              type="text"
              id="transaction-search"
              placeholder="e.g. StarBucks"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div className="transaction-filter-group">
          <label htmlFor="date-range">Date Range</label>
          <select
            name=""
            id="date-range"
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="This Month">This Month</option>
            <option value="This Year">This Year</option>
            <option value="All Time">All Time</option>
          </select>
        </div>
        <div className="transaction-filter-group">
          <label htmlFor="category-filter">Category</label>

          <select
            name=""
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setCurrentPage(1);
            }}
          >
            {categories.map((category) => (
              <option value={category} key={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleDownloadCSV}
          disabled={filteredExpenses.length === 0}
          className="download-csv-button"
        >
          <Download size={16} />
          Download CSV
        </button>
      </section>
      <section className="transactions-card">
        <TransactionTable
          expenses={currentExpenses}
          onEdit={onEdit}
          onDelete={onDelete}
        />
        <div className="transactions-pagination">
          <p>
            Showing {filteredExpenses.length === 0 ? 0 : startIndex + 1}-
            {Math.min(endIndex, filteredExpenses.length)} of{" "}
            {filteredExpenses.length} results
          </p>
          <div className="pagination-buttons">
            <button
              aria-label="Previous page"
              disabled={activePage === 1}
              onClick={() => setCurrentPage(activePage - 1)}
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={activePage === page ? "active-page" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ),
            )}
            <button
              aria-label="Previous Page"
              disabled={activePage === totalPages}
              onClick={() => setCurrentPage(activePage + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Transactions;
