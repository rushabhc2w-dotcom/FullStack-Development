import { useState } from "react";
import { User, Bell, Wallet, Save } from "lucide-react";

import "../styles/Settings.css";

function Settings({ user, onUpdateProfile }) {
  const [settings, setSettings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenseSettings")) || {};
    } catch {
      return {};
    }
  });

  const [fullName, setFullName] = useState(user || "");
  const [email, setEmail] = useState(settings.email || "");

  const [notifications, setNotifications] = useState(
    settings.notifications ?? true,
  );

  const [budgetReminders, setBudgetReminders] = useState(
    settings.budgetReminders ?? false,
  );

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!fullName.trim()) {
      setError("Please enter your full name");
      return;
    }

    const updatedSettings = {
      fullName: fullName.trim(),
      email: email.trim(),
      notifications: notifications,
      budgetReminders: budgetReminders,
      currency: "INR",
    };
    localStorage.setItem("expenseSettings", JSON.stringify(updatedSettings));

    setSettings(updatedSettings);
    onUpdateProfile(fullName.trim());
    setMessage("settings saved successfully!");
  };

  return (
    <div className="settings-page">
      <div className="settings-page-header">
        <h1>Settings</h1>
        <p>Manage your account and application preferences.</p>
      </div>

      <form className="settings-form" onSubmit={handleSaveSettings}>
        <div className="settings-card">
          <div className="settings-card-header">
            <div className="settings-card-icon">
              <User size={22} />
            </div>
            <div>
              <h3>Profile Information</h3>
              <p>Update your personal information.</p>
            </div>
          </div>
          <div className="settings-divider"></div>

          <div className="settings-profile">
            <div className="settings-avatar"> <img src="/images/profile.png" alt="Profile" /></div>
            <div className="settings-profile-details">
              <h3>{fullName || "Student"}</h3>
              <p>Student Account</p>
            </div>
          </div>

          <div className="settings-input-row">
            <div className="settings-input-group">
              <label htmlFor="fullName">Full Name</label>

              <input
                type="text"
                id="fullName"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setMessage("");
                  setError("");
                }}
              />
            </div>

            <div className="settings-input-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage("");
                }}
              />
            </div>
          </div>
        </div>
        <div className="settings-card">
          <div className="settings-card-header">
            <div className="settings-card-icon">
              <Bell size={22} />
            </div>
            <h3>Notifications</h3>
            <p>Manage your notification preferences.</p>
          </div>
        </div>
        <div className="settings-divider"></div>
        <div className="settings-option">
          <div>
            <h4>Expense Notifications</h4>
            <p>Receive updates about your expenses.</p>
          </div>
          <label className="settings-switch">
            <input
              type="checkbox"
              aria-label="Expense Notification"
              checked={notifications}
              onChange={(e) => {
                setNotifications(e.target.checked);
                setMessage("");
              }}
            />
            <span className="settings-slider"></span>
          </label>
        </div>

        <div className="settings-option">
          <div>
            <h4>Budget Reminder</h4>
            <p>Receive reminders to manage your spending.</p>
          </div>

          <label className="settings-switch">
            <input
              type="checkbox"
              aria-label="Budget Reminders"
              checked={budgetReminders}
              onChange={(e) => {
                setBudgetReminders(e.target.checked);
                setMessage("");
              }}
            />
            <span className="settings-slider"></span>
          </label>
        </div>
      

      <div className="settings-card">
        <div className="settings-card-header">
          <div className="settings-card-icon">
            <Bell size={22} />
          </div>

          <div>
            <h3>Notifications</h3>
            <p>Manage your notification preferences.</p>
          </div>
        </div>

        <div className="settings-divider"></div>

        <div className="settings-option">
          <div>
            <h4>Expense Notifications</h4>
            <p>Receive updates about your expenses.</p>
          </div>

          <label className="settings-switch">
            <input
              type="checkbox"
              aria-label="Expense Notifications"
              checked={notifications}
              onChange={(e) => {
                setNotifications(e.target.checked);
                setMessage("");
              }}
            />
            <span className="settings-slider"></span>
          </label>
        </div>

        <div className="settings-option">
          <div>
            <h4>Budget Reminders</h4>
            <p>Receive reminders to manage your spending.</p>
          </div>

          <label className="settings-switch">
            <input
              type="checkbox"
              aria-label="Budget Reminders"
              checked={budgetReminders}
              onChange={(e) => {
                setBudgetReminders(e.target.checked);
                setMessage("");
              }}
            />
            <span className="settings-slider"></span>
          </label>
        </div>
      </div>
      <div className="settings-actions">
        {error && <p className="settings-error">{error}</p>}

        {message && <p className="settings-success">{message}</p>}

        <button className="save-settings-button">
          <Save size={18} />
          Save Changes
        </button>
      </div>
      </form>
    </div>
  );
}

export default Settings;
