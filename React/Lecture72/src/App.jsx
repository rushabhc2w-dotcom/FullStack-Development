import { NavLink, Routes, Route } from "react-router";
import "./App.css";
import UserAdd from "./UserAdd";
import UserList from "./UserList";
import UserEdit from "./UserEdit";

export default function App() {
  return (
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/add">Add User</NavLink>
        </li>
      </ul>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<UserAdd />} />
        <Route path="/edit/:id" element={<UserEdit />} />
      </Routes>
    </div>
  );
}