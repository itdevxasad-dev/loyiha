import React, { useState, useEffect, useRef } from 'react';
import Logo from "../assets/icons/Devpath__logo.png";
import { NavLink, useNavigate } from 'react-router-dom';

function Header() {
  const [open, setOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [initials, setInitials] = useState("AT");
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user && user.firstName && user.lastName) {
      setInitials(`${user.firstName[0].toUpperCase()}${user.lastName[0].toUpperCase()}`);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const closeDropdown = () => {
    if (!open) return;
    setIsClosing(true);
    setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
    }, 180); 
  };

  const handleLogout = () => {
    closeDropdown();
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const handleNavigate = (path) => {
    closeDropdown();
    navigate(path);
  };

  return (
    <header className="bg-[#F7F8FA] shadow-sm relative">
      <div className="container mx-auto">
        <div className="p-[10px] flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center">
            <img width={90} className="rounded-[10px]" src={Logo} alt="DevPath Logo" />
            <h1 className="text-[20px] ml-2 font-semibold">DevPath</h1>
          </div>

          {/* NAVIGATION */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-[50px]">
              {[{ to: "/home", label: "Home" }, { to: "/courses", label: "Courses" }, { to: "/history", label: "History" }].map((item, i) => (
                <li className="text-[18px] relative" key={i}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `relative pb-1 transition-all duration-300 ${isActive ? "text-blue-600 font-medium" : "text-gray-700 hover:text-blue-600"}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ${isActive ? "w-full" : "w-0 hover:w-full"}`}></span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="w-[45px] h-[45px] rounded-full bg-gradient-to-r from-blue-500 to-blue-600 
                         text-white flex items-center justify-center text-[18px] font-bold shadow-md
                         hover:shadow-lg transition-all duration-200 ring-4 ring-blue-100"
            >
              {initials}
            </button>

            {open && (
              <div
                className={`absolute right-0 mt-3 w-[240px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 origin-top-right
                  ${isClosing ? 'animate-dropdown-close' : 'animate-dropdown-open'}`}
              >
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm text-gray-500">Hisob</p>
                  <p className="font-semibold text-gray-800">{initials} • Talaba</p>
                </div>

                <button
                  onClick={() => handleNavigate('/home')}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-150"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span className="text-gray-700">Bosh sahifa</span>
                </button>

                <button
                  onClick={() => handleNavigate('/profile')}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-150"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span className="text-gray-700">Profil ma'lumotlari</span>
                </button>

                <div className="border-t border-gray-100 mt-2 pt-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 transition-colors duration-150 text-red-600 font-medium"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    <span>Chiqish</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;