import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Droplets,
  Dumbbell,
  Lightbulb,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const NavBar = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 py-2 px-1 text-gray-900 transition duration-300 ${
      isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 py-2.5 shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-screen-xl px-4 mx-auto">
        {/* Left Side - Logo */}
        <NavLink to="/" className="flex items-center gap-2 flex-shrink-0">
          <img
            src="https://www.svgrepo.com/show/499962/music.svg"
            alt="Logo"
            className="h-6 w-6 sm:h-8 sm:w-8"
          />
          <span className="text-lg sm:text-xl font-semibold text-gray-900 hidden sm:inline">
            Landwind
          </span>
        </NavLink>

        {/* Center - NavLinks (Hidden on Mobile) */}
        <ul className="hidden md:flex items-center gap-2 lg:gap-6">
          <li>
            <NavLink to="/" className={linkStyle}>
              <LayoutDashboard size={18} />
              <span className="hidden lg:inline">Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/water" className={linkStyle}>
              <Droplets size={18} />
              <span className="hidden lg:inline">Water</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/exercise" className={linkStyle}>
              <Dumbbell size={18} />
              <span className="hidden lg:inline">Exercise</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/tips" className={linkStyle}>
              <Lightbulb size={18} />
              <span className="hidden lg:inline">Tips</span>
            </NavLink>
          </li>

          {/* Dropdown - Services */}
          <li className="relative">
            <button
              onClick={() => setOpenDropdown(!openDropdown)}
              className="flex items-center gap-2 py-2 px-1 text-gray-900 hover:text-green-500 transition duration-300"
            >
              <span className="hidden lg:inline">Services</span>
              <ChevronDown size={16} />
            </button>
            {openDropdown && (
              <ul className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
                <li>
                  <NavLink
                    to="symptom-checker"
                    className="block px-4 py-2 hover:bg-green-50 hover:text-green-600 text-sm"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Health Checker Ai
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/ambulance-booking"
                    className="block px-4 py-2 hover:bg-green-50 hover:text-green-600 text-sm"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Ambulance Booking
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/support"
                    className="block px-4 py-2 hover:bg-green-50 hover:text-green-600 text-sm"
                    onClick={() => setOpenDropdown(false)}
                  >
                    Other
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>

        {/* Right Side - ID + Logout (Hidden on Small Mobile) */}
        <div className="hidden sm:flex items-center gap-2 md:gap-4">
          <span className="text-sm sm:text-base text-gray-900 font-medium">
            ID: 12345
          </span>
          <button className="bg-green-400 text-white font-medium rounded-lg text-xs sm:text-sm px-3 sm:px-4 py-2 hover:bg-green-500 transition whitespace-nowrap">
            Logout
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center text-gray-900 hover:text-green-500 transition"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu (Shown below navbar on Mobile) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-200">
          <div className="max-w-screen-xl px-4 mx-auto py-3">
            {/* Mobile NavLinks */}
            <ul className="space-y-3">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `flex items-center gap-2 py-2 px-3 rounded ${
                      isActive
                        ? "text-green-500 font-semibold bg-green-50"
                        : "text-gray-900 hover:bg-gray-100"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/water"
                  className={({ isActive }) =>
                    `flex items-center gap-2 py-2 px-3 rounded ${
                      isActive
                        ? "text-green-500 font-semibold bg-green-50"
                        : "text-gray-900 hover:bg-gray-100"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Droplets size={18} />
                  Water Intake
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/exercise"
                  className={({ isActive }) =>
                    `flex items-center gap-2 py-2 px-3 rounded ${
                      isActive
                        ? "text-green-500 font-semibold bg-green-50"
                        : "text-gray-900 hover:bg-gray-100"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Dumbbell size={18} />
                  Exercise
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/tips"
                  className={({ isActive }) =>
                    `flex items-center gap-2 py-2 px-3 rounded ${
                      isActive
                        ? "text-green-500 font-semibold bg-green-50"
                        : "text-gray-900 hover:bg-gray-100"
                    }`
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Lightbulb size={18} />
                  Tips
                </NavLink>
              </li>

              {/* Mobile Dropdown */}
              <li>
                <button
                  onClick={() => setOpenDropdown(!openDropdown)}
                  className="w-full flex items-center gap-2 py-2 px-3 rounded text-gray-900 hover:bg-gray-100"
                >
                  Services
                  <ChevronDown
                    size={16}
                    className={`ml-auto transition ${
                      openDropdown ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openDropdown && (
                  <ul className="mt-2 ml-4 border-l-2 border-gray-300 space-y-1">
                    <li>
                      <NavLink
                        to="/appointment"
                        className="block py-2 px-3 text-sm text-gray-700 hover:text-green-600 hover:bg-green-50 rounded"
                        onClick={() => {
                          setOpenDropdown(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Appointment Booking
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/ambulance-booking"
                        className="block py-2 px-3 text-sm text-gray-700 hover:text-green-600 hover:bg-green-50 rounded"
                        onClick={() => {
                          setOpenDropdown(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Ambulance Booking
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/support"
                        className="block py-2 px-3 text-sm text-gray-700 hover:text-green-600 hover:bg-green-50 rounded"
                        onClick={() => {
                          setOpenDropdown(false);
                          setMobileMenuOpen(false);
                        }}
                      >
                        Other
                      </NavLink>
                    </li>
                  </ul>
                )}
              </li>
            </ul>

            {/* Mobile Bottom Section */}
            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
              <span className="text-sm text-gray-900 font-medium">
                ID: 12345
              </span>
              <button className="bg-green-400 text-white font-medium rounded-lg text-sm px-4 py-2 hover:bg-green-500 transition">
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
