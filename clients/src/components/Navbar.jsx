import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import { useClerk, UserButton } from "@clerk/clerk-react";
import { useAppcontext } from "../context/AppContext";

const BookIcon = () => (
  <svg
    className="w-5 h-5 text-gray-700"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M5 19V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v13H7a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h12M9 3v14m7 0v4"
    />
  </svg>
);

const Navbar = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/rooms" },
    { name: "Experience", path: "/" },
    { name: "About", path: "/" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { openSignIn } = useClerk();
  const location = useLocation();
  const { user, navigate, isOwner, setShowHotelReg } = useAppcontext();

  useEffect(() => {
    setIsScrolled(location.pathname !== "/");

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${
        isScrolled
          ? "bg-white/80 shadow-md text-gray-700 backdrop-blur-lg py-3 md:py-4"
          : "py-4 md:py-6 text-white"
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <img
          src={assets.gardenlogo}
          alt="logo"
          className={`h-16 md:h-20 ${isScrolled ? "invert opacity-80" : ""}`}
        />
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className={`group flex flex-col gap-0.5 ${
              isScrolled ? "text-gray-700" : "text-white"
            } text-sm md:text-base`}
          >
            {link.name}
            <div
              className={`${
                isScrolled ? "bg-gray-700" : "bg-white"
              } h-0.5 w-0 group-hover:w-full transition-all duration-300`}
            />
          </Link>
        ))}

        {user && (
          <button
            className={`border px-4 py-1 text-sm font-light rounded-full cursor-pointer ${
              isScrolled ? "text-black" : "text-white"
            } transition-all`}
            onClick={() =>
              isOwner ? navigate("/owner") : setShowHotelReg(true)
            }
          >
            {isOwner ? "Dashboard" : "List your Hotel"}
          </button>
        )}
      </div>

      {/* Desktop Right */}
      <div className="hidden md:flex items-center gap-4">
        <img
          src={assets.searchIcon}
          alt="search"
          className={`h-6 md:h-7 transition-all duration-500 ${
            isScrolled ? "invert" : ""
          }`}
        />

        {user ? (
          <UserButton>
            <UserButton.MenuItems>
              <UserButton.Action
                label="My Bookings"
                labelIcon={<BookIcon />}
                onClick={() => navigate("/my-bookings")}
              />
            </UserButton.MenuItems>
          </UserButton>
        ) : (
          <button
            onClick={openSignIn}
            className="bg-black text-white px-6 py-2.5 rounded-full ml-4 transition-all duration-500 text-sm md:text-base"
          >
            Login
          </button>
        )}
      </div>

    {/* Mobile: Login/Profile + Menu */}
<div className="flex items-center md:hidden gap-1 mr-4">
  {/* Login / Profile */}
  {user ? (
    <UserButton>
      <UserButton.MenuItems>
        <UserButton.Action
          label="My Bookings"
          labelIcon={<BookIcon />}
          onClick={() => navigate("/my-bookings")}
        />
      </UserButton.MenuItems>
    </UserButton>
  ) : (
    <button
      onClick={openSignIn}
      className="bg-black text-white px-3 py-2 rounded-full text-sm"
    >
      Login
    </button>
  )}

  {/* Menu toggle */}
  <img
    onClick={() => setIsMenuOpen(!isMenuOpen)}
    src={assets.menuIcon}
    alt="menu"
    className={`h-4 cursor-pointer ml-3 ${isScrolled ? "invert" : ""}`}
  />
</div>


      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen  bg-white flex flex-col md:hidden items-start justify-start pt-20 pl-6 gap-4 font-medium text-gray-800 transition-transform duration-500 ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          className="absolute top-5 right-12"
          onClick={() => setIsMenuOpen(false)}
        >
          <img src={assets.closeIcon} alt="closemenu" className="h-5" />
        </button>

        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className="text-base py-1 ml-35"
          >
            {link.name}
          </Link>
        ))}

        {user && (
          <button
            className="border px-3 py-1 text-sm rounded-full mt-2 ml-31"
            onClick={() => {
              navigate("/owner");
              setIsMenuOpen(false);
            }}
          >
            Dashboard
          </button>
        )}

        {!user && (
          <button
            onClick={openSignIn}
            className="bg-black text-white px-5 py-2 rounded-full mt-2 ml-33 text-sm"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
