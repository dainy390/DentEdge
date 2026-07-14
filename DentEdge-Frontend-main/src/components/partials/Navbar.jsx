import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CTABanner from "../Layout/CTABanner";
import logo from "../../assets/logo.png";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const clinicSubmenu = [
    { label: "Facilities", path: "/facilities" },
    { label: "Gallery", path: "/gallery" },
    { label: "FAQ", path: "/faq" },
  ];

  const servicesSubmenu = [
    { label: "Dental Implants", path: "/dental-implants" },
    { label: "Teeth Whitening", path: "/teeth-whitening" },
    { label: "Root Canal Treatment", path: "/root-canal" },
    { label: "Crowns & Dentures", path: "/bridges" },
    { label: "Smile Makeover", path: "/smile" },
    { label: "Kids Dentistry", path: "/kid" },
    { label: "Braces & Aligners", path: "/braces" },
    { label: "Gum Treatment", path: "/advanced-gum-treatment" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card shadow-sm">
      <CTABanner />

      <nav className="mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-20 gap-2">
          
          {/* Logo - Scales down on smaller desktops */}
          <Link to="/" className="flex-shrink-0">
            <div className="w-[120px] xl:w-[155px] 2xl:w-[220px] transition-all duration-300">
              <img src={logo} alt="Dentedge Logo" className="w-full h-auto"/>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1 min-w-0">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about-us">About Us</NavLink>

            {/* Clinic Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("clinic")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-0.5 px-2 xl:px-4 py-2 text-[11px] xl:text-sm font-medium text-foreground hover:text-primary rounded-lg hover:bg-accent whitespace-nowrap">
                The Clinic
                <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4"/>
              </button>

              <AnimatePresence>
                {activeDropdown === "clinic" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-1 bg-card rounded-lg shadow-lg py-2 min-w-[180px]"
                  >
                    {clinicSubmenu.map(item => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link to="/services">
                <button className="flex items-center gap-0.5 px-2 xl:px-4 py-2 text-[11px] xl:text-sm font-medium hover:text-primary rounded-lg hover:bg-accent whitespace-nowrap">
                  Services
                  <ChevronDown className="w-3 h-3 xl:w-4 xl:h-4"/>
                </button>
              </Link>

              <AnimatePresence>
                {activeDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-1 bg-card rounded-lg shadow-lg py-2 min-w-[220px]"
                  >
                    {servicesSubmenu.map(item => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/tourism">Dental Tourism</NavLink>
            <NavLink to="/contact-us">Contact</NavLink>
          </div>

          {/* Auth Buttons - More compact on smaller desktops */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3 flex-shrink-0">
            {!user ? (
              <>
                <Link to="/login" className="px-3 xl:px-5 py-2 border border-primary text-primary text-[11px] xl:text-sm rounded-full hover:bg-primary hover:text-white whitespace-nowrap">
                  Login
                </Link>
                <Link to="/signup" className="px-3 xl:px-5 py-2 border border-primary text-primary text-[11px] xl:text-sm rounded-full hover:bg-primary hover:text-white whitespace-nowrap">
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="px-2 xl:px-4 py-2 text-[11px] xl:text-sm rounded-lg hover:bg-primary/10 whitespace-nowrap">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-2 xl:px-4 py-2 text-red-500 text-[11px] xl:text-sm hover:bg-red-50 rounded-lg whitespace-nowrap"
                >
                  Logout
                </button>
                <Link
                  to="/booking"
                  className="px-4 xl:px-6 py-2 bg-primary text-white text-[11px] xl:text-sm rounded-full hover:bg-primary/90 whitespace-nowrap"
                >
                  Book Appointment
                </Link>
              </>
            )}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
          >
            {mobileMenuOpen ? <X/> : <Menu/>}
          </button>
        </div>
      </nav>
    </header>
  );
};

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="px-2 xl:px-4 py-2 text-[11px] xl:text-sm font-medium hover:text-primary rounded-lg hover:bg-accent whitespace-nowrap"
  >
    {children}
  </Link>
);

export default Navbar;