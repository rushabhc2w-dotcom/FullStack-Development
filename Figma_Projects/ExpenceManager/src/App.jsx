import { useEffect, useState } from "react";
import Transactions from "./pages/Transactions";
import Login from "./pages/Login";
import Dashboard from "./pages/DashBoard";
import Sidebar from "./components/SideBar";
import Header from "./components/Header";
import AddExpense from "./pages/AddExpense";
import { expenseData } from "./data/expenseData";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";
import "./styles/Layout.css";

function App() {
  const [user, setUser] = useState(() => {
    return localStorage.getItem("expenseUser") || "";
  });
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [editingExpense, setEditingExpense] = useState(null);

  const [expenses, setExpenses] = useState(() => {
    try {
      const savedExpenses = localStorage.getItem("expenses");
      return savedExpenses ? JSON.parse(savedExpenses) : expenseData;
    } catch {
      return expenseData;
    }
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleSaveExpense = (expense) => {
    if (editingExpense) {
      setExpenses((previosExpenses) =>
        previosExpenses.map((item) =>
          item.id === expense.id ? expense : item,
        ),
      );
    } else {
      setExpenses((previosExpenses) => [expense, ...previosExpenses]);
    }
    setEditingExpense(null);
    setSearch("");
    setActivePage("Dashboard");
  };

  const handleLogin = (userName, remember) => {
    setUser(userName);
    setActivePage("Dashboard");
    setSearch("");

    if (remember) {
      localStorage.setItem("expenseUser", userName);
    } else {
      localStorage.removeItem("expenseUser");
    }
  };

  const handleLogout = () => {
    setUser("");
    setSearch("");
    setActivePage("Dashboard");

    localStorage.removeItem("expenseUser");
  };
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?",
    );
    if (confirmDelete) {
      setExpenses((previosExpenses) =>
        previosExpenses.filter((expense) => expense.id !== id),
      );
    }
  };
  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setActivePage("Add Expense");
  };
  const handleCancel = () => {
    setEditingExpense(null);
    setActivePage("Dashboard");
  };
  const handlePageChange = (page) => {
    setEditingExpense(null);
    setActivePage(page);
  };
  const handleUpdateProfile = (newName) => {
    setUser(newName);

    if (localStorage.getItem("expenseUser") !== null) {
      localStorage.setItem("expenseUser", newName);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <Dashboard
            expenses={expenses}
            search={search}
            onEdit={handleEdit}
            onDelete={handleDelete}
            setActivePage={setActivePage}
          />
        );
      case "Add Expense":
        return (
          <AddExpense
            key={editingExpense?.id || "new"}
            onSave={handleSaveExpense}
            onCancel={handleCancel}
            editingExpense={editingExpense}
          />
        );

      case "Transactions":
        return (
          <Transactions
            key={search}
            expenses={expenses}
            search={search}
            onEdit={handleEdit}
            onDelete={handleDelete}
            setActivePage={handlePageChange}
          />
        );
      case "Categories":
        return <Categories expenses={expenses} />;

      case "Settings":
        return <Settings user={user} onUpdateProfile={handleUpdateProfile} />;

      default:
        return <h1>Page Not Found</h1>;
    }
  };
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
      />

      <main className="main-layout">
        <Header user={user} search={search} setSearch={setSearch} />
        <div className="page-content">{renderPage()}</div>
      </main>
    </div>
  );
}

export default App;
