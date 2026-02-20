import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h2>MiniShop</h2>
      <div>
        <NavLink to="/">Products</NavLink>
        <NavLink to="/cart">
          Cart ({cart.length})
        </NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;