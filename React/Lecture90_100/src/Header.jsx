import { Link } from "react-router";
import AddToCart from "./AddToCart";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h2>ShopEase</h2>
      </div>

      <nav className="navigation">
        <ul>
            <li><Link to="/">Home</Link></li>
        </ul>
      </nav>
      <AddToCart/>
    </header>
  );
};

export default Header;
