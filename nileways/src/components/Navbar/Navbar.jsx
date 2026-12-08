import Logo from "./logo.png";
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { UserRound, Menu, X, LogIn } from "lucide-react";

import { supabase } from "../../lib/supabase";

import "./Navbar.css";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT US", href: "/about" },
  { name: "TRANSPORTATION", href: "/transportation" },
  { name: "TRIPS", href: "/trips" },
  { name: "STAYS", href: "/stays" },
  { name: "CONTACT US", href: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Check authentication state
  useEffect(() => {
    let mounted = true;

    const getCurrentUser = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!error && mounted) {
        setUser(data.session?.user ?? null);
      }
    };

    getCurrentUser();

    // Listen for login, logout and session changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={Logo} alt="NileWaves Logo" />
        </Link>

        {/* Navigation Links */}
        <nav className={`navbar-nav ${menuOpen ? "menu-open" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          {/* Plan a Trip Button */}
          <Link
            to="/trips"
            className="plan-trip-btn"
            onClick={closeMenu}
          >
            PLAN A TRIP
          </Link>

          {/* Login Button - Only when logged out */}
          {!user && (
            <Link
              to="/login"
              className="navbar-login-btn"
              aria-label="Log In"
              title="Log In"
              onClick={closeMenu}
            >
              <span className="login-text">LOG IN</span>
              <LogIn size={18} strokeWidth={1.75} className="login-icon" />
            </Link>
          )}

          {/* Profile Button - Only when logged in */}
          {user && (
            <Link
              to="/profile"
              className="profile-btn"
              aria-label="Profile"
              title="My Profile"
              onClick={closeMenu}
            >
              <UserRound size={17} strokeWidth={1.5} />
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;