import { FaUserCircle, FaBell } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import logo from "./assets/logo.png";
import { useSelector } from "react-redux";
import CartDrawer from "./CartDrawer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const cartCount = useSelector(state => state.carts.items.length);
  const [cartOpen, setCartOpen] = useState(false);
   const navigate = useNavigate();
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-orange-500 font-semibold"
      : "hover:text-orange-500";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      
      {/* Left - Logo */}
      <NavLink to="/" className="flex items-center space-x-2">
        <img
          src={logo}
          alt="FoodApp Logo"
          className="h-10 w-auto"
        />
        <span className="text-xl font-bold text-red-500">
          Fresh Bites
        </span>
      </NavLink>

      {/* Center - Menu */}
      <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
        <li>
          <NavLink to="/" className={linkClass}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/food" className={linkClass}>Food</NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={linkClass}>Cart</NavLink>
        </li>
      
        <li>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </li>
      </ul>

      {/* Right - Icons */}
      <div className="flex items-center space-x-5 text-gray-700 text-2">
       <button
  onClick={() => setCartOpen(true)}
  className="relative p-2 hover:bg-gray-100 rounded"
>
  {/* Cart Icon */}
  <i className="ri-shopping-basket-line text-2xl text-gray-800"></i>

  {/* Badge */}
  <span
    className="absolute -top-1 -right-1 bg-red-500 text-white
               text-[10px] font-semibold rounded-full
               w-5 h-5 flex items-center justify-center"
  >
    {cartCount}
  </span>
</button>


      {/* Drawer - passes state */}
      <CartDrawer open={cartOpen} setOpen={setCartOpen} />

        <span className="user">
  <button
      onClick={() => navigate("/login")}
      className="p-2 rounded hover:bg-gray-100 transition"
    >
      <i className="ri-user-line text-2xl text-gray-800"></i>
    </button>
</span>

      </div>

    </nav>
  );
};

export default Navbar;
