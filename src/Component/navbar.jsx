import React, { useState } from "react";
import { ShoppingCart, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar({ cartCount }) {
  const [inOpen, setInOpen] = useState(false);
  const [active, setActive] = useState(false);
  const location = useLocation();

  const handleUser = () => setInOpen(!inOpen);
  const handleUs = () => setActive(!active);

  const handelboth = () => {
    handleUser();
    handleUs();
  };

  // Set text color based on route
  const isHome = location.pathname === "/";
  const textColor = isHome ? "text-white" : "text-black ";
  const iconColor = isHome ? "text-white" : "text-black  hover:text-white";
  const navBg = isHome ? "bg-transparent" : "bg-white";

  return (
    <nav className={`absolute top-0 left-0 w-full flex items-center justify-between px-4 py-8 z-20 ${navBg}`}>
      <ul className="container mx-auto flex flex-wrap justify-between items-center px-4 md:px-2">
        {/* Logo */}
        <img className="w-[64px] h-[64px]" src="/Frame 2.svg" alt="logo" />

        {/* Menu Links */}
        <div className="flex gap-4 md:gap-6">
          <li>
            <Link to="/" className={`text-sm sm:text-base md:text-lg lg:text-xl hover:text-blue-400 ${textColor}`}>
              HOME
            </Link>
          </li>
          <li>
            <a href="#About" className={`text-sm sm:text-base md:text-lg lg:text-xl hover:text-blue-400 ${textColor}`}>
              ABOUT
            </a>
          </li>
          <li>
            <a href="#Brands" className={`text-sm sm:text-base md:text-lg lg:text-xl hover:text-blue-400 ${textColor}`}>
              BRANDS
            </a>
          </li>
          <li>
            <a href="#contact" className={`text-sm sm:text-base md:text-lg lg:text-xl hover:text-blue-400 ${textColor}`}>
              CONTACT
            </a>
          </li>
        </div>

        {/* Right Side (Cart + User) */}
        <div className="relative flex items-center gap-2 md:gap-6">
          <Link to="/cart" className="rounded p-2 border-[1px] border-gray-400 hover:bg-indigo-600">
            <ShoppingCart className={`w-4 h-4 md:w-5 md:h-5 ${iconColor}`} />
            {cartCount > 0 && (
              <span className="absolute -top-3 -left-1 bg-red-600 text-white text-xs rounded-full p-1 px-2">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            className={`rounded p-2 border-[1px] 
              ${active ? "bg-blue-600" : "border-gray-400 hover:bg-indigo-600"}`}
          >
            <User
              size={20}
              className={`w-4 h-4 md:w-5 md:h-5 ${iconColor}`}
              onClick={handelboth}
            />
          </Link>

          {/* Dropdown */}
          <ul
            className={`w-[200px] absolute right-0 top-12 bg-blue-600 rounded p-4 gap-4 ${
              inOpen ? "flex flex-col" : "hidden"
            }`}
          >
            <li>
              <Link to="/">Sign In</Link>
            </li>
            <li>
              <Link to="/">My Bag</Link>
            </li>
          </ul>
        </div>
      </ul>
    </nav>
  );
}

export default Navbar;
