import {
  Utensils,
  Bus,
  GraduationCap,
  Clapperboard,
  TrendingUp,
  ArrowDown,
} from "lucide-react";

import ExpenseCard from "../components/ExpenceCard";
import MonthlyChart from "../components/MonthlyChart";
import TransactionTable from "../components/TransactionTable";

import "../styles/Dashboard.css";

function Dashboard({ expenses, search, onEdit, onDelete, setActivePage }) {
  const categories = [
    {
      title: "Food & Dining",
      icon: Utensils,

      color: "rgba(234, 88, 12, 1)",
      background: "rgba(255, 237, 213, 1)",
      statusText: "+4.5% from last month",
      statusIcon: TrendingUp,
      statusColor: "rgba(14, 161, 108, 1)",
    },
    {
      title: "Travel",
      icon: Bus,
      color: "rgba(37, 99, 235, 1)",
      background: "rgba(219, 234, 254, 1)",
      statusText: "₹150 pending",
      statusIcon: ArrowDown,
      statusColor: "rgba(80, 95, 118, 1)",
    },
    {
      title: "Tuition & Fees",
      icon: GraduationCap,
      color: "rgba(147, 51, 234, 1)",
      background: "rgba(243, 232, 255, 1)",
      statusText: "8% increase this week",
      statusIcon: TrendingUp,
      statusColor: "rgba(186, 26, 26, 1)",
    },
    {
      title: "Entertainment",
      icon: Clapperboard,
      color: "rgba(219, 39, 119, 1)",
      background: "rgba(252, 231, 243, 1)",
      statusText: "8% increase this week",
      statusIcon: TrendingUp,
      statusColor: "rgba(186, 26, 26, 1)",
    },
  ];
  const calculateTotal = (category) => {
    return expenses
      .filter(
        (expense) =>
          expense.category === category && expense.type === "expense",
      )
      .reduce((total, expense) => total + expense.amount, 0);
  };
  const filteredExpenses = expenses
    .filter((expense) => {
      const searchValue = search.toLowerCase().trim();

      return (
        expense.title.toLowerCase().includes(searchValue) ||
        expense.category.toLowerCase().includes(searchValue)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const recentExpenses = filteredExpenses.slice(0, 5);
  return (
    <div className="dashboard-page">
      <div className="expense-cards">
        {categories.map((category) => (
          <ExpenseCard
            key={category.title}
            title={category.title}
            amount={calculateTotal(category.title)}
            icon={category.icon}
            color={category.color}
            background={category.background}
            statusText={category.statusText}
            statusIcon={category.statusIcon}
            statusColor={category.statusColor}
          />
        ))}
      </div>
      <MonthlyChart expenses={expenses} />

      {/* Recent Transactions */}

      <section className="recent-transactions">
        <div className="transactions-heading">
          <h3>Recent Transactions</h3>

          <button
            className="view-all-button"
            onClick={() => setActivePage("Transactions")}
          >
            View All
          </button>
        </div>

        <TransactionTable
          expenses={recentExpenses}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </section>
    </div>
  );
}

export default Dashboard;
