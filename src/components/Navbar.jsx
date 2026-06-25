import { Link } from "react-router-dom";
import logo from "../assets/logo-new.png";
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">

        <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">

           <img
             src={logo}
             alt="PocketMoney Logo"
             className="h-30 w-30 object-contain"
             style={{ paddingLeft: "3rem" }}
           />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">

            <a
              href="#hero"
              className="font-medium text-slate-600 hover:text-indigo-600 transition"
            >
              Home
            </a>

            <a
              href="#services"
              className="font-medium text-slate-600 hover:text-indigo-600 transition"
            >
              Services
            </a>

            <a
              href="#stats-section"
              className="font-medium text-slate-600 hover:text-indigo-600 transition"
            >
              About
            </a>

            <a
              href="#footer-section"
              className="font-medium text-slate-600 hover:text-indigo-600 transition"
            >
              Contact
            </a>
          </div>

          {/* Desktop Buttons */}
              <div className="hidden md:flex items-center gap-3">

      <Link to="/login">
        <button className="px-5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition">
          Login
        </button>
      </Link>

      <Link to="/register">
        <button className="px-5 py-2.5 rounded-xl text-white font-medium bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-200 hover:scale-105 transition">
          Get Started
        </button>
      </Link>

    </div>

        </div>
      </nav>
  );
}

export default Navbar;