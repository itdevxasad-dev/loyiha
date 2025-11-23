// src/Components/Login.jsx
import React, { useState, useEffect } from "react";
import Logo from "../assets/icons/Devpath__logo.png";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [phone, setPhone] = useState(""); // faqat 9 ta raqam saqlanadi
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  // Dark mode yuklash
  useEffect(() => {
    const saved = localStorage.getItem("darkmode") === "true";
    (saved);
    if (saved) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkmode", String(newMode));
    document.documentElement.classList.toggle("dark", newMode);
  };

  // Telefon formatlash: (99) 123 45 67
  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 9);
    if (!digits) return "";
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 5) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
  };

  const handlePhoneChange = (e) => {
    const input = e.target.value;
    const digits = input.replace(/\D/g, "").slice(0, 9);
    setPhone(digits);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // 1. Telefon 9 ta raqam bo'lishi kerak
    if (phone.length !== 9) {
      setError("Telefon raqam to'liq emas (9 ta raqam kerak)");
      return;
    }

    // 2. Parol aniq 6 ta belgi bo'lishi kerak
    if (password.length !== 6) {
      setError("Parol aniq 6 ta belgidan iborat bo'lishi kerak");
      return;
    }

    // 3. Foydalanuvchi bazasidan izlash
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const fullPhone = "998" + phone;
    const user = users.find(u => u.phone === fullPhone && u.password === password);

    if (!user) {
      setError("Telefon raqam yoki parol noto'g'ri");
      return;
    }

    // Muvaffaqiyatli kirish
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/home");
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-8 sm:py-12 transition-all duration-500 ${darkMode
      ? "bg-gradient-to-br from-[#0a1d37] to-[#021e42]"
      : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}>
      <div className={`w-full max-w-md mx-auto p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl border transition-all duration-500 ${darkMode
        ? "bg-[#0c2a5b]/90 border-blue-900/50"
        : "bg-white/95 border-gray-200"
        }`}>
        {/* Logo va Dark Mode */}
        <div className="flex justify-between items-center mb-8">
          <img src={Logo} alt="DevPath" className="h-12 sm:h-14 drop-shadow-lg" />
          <button
            onClick={toggleDarkMode}
            className={`p-3 rounded-full transition-all duration-300 shadow-md ${darkMode
              ? "bg-blue-900/50 hover:bg-blue-800/70 text-yellow-400"
              : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>
        </div>

        {/* Sarlavha */}
        <h2 className={`text-3xl sm:text-4xl font-bold text-center mb-8 ${darkMode ? "text-white" : "text-gray-800"}`}>
          Xush kelibsiz!
        </h2>

        {/* Xato xabari */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-400 text-center font-medium animate-pulse text-sm sm:text-base">
            {error}
          </div>
        )}

        {/* Forma */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Telefon */}
          <div className="group">
            <div className={`flex items-center border-2 rounded-2xl overflow-hidden transition-all duration-300 focus-within:border-blue-500 ${darkMode ? "border-gray-700 bg-[#0f2f66]/50" : "border-gray-300 bg-white"
              }`}>
              <div className="flex items-center px-3 sm:px-4 py-3.5">
                <img src="https://flagcdn.com/uz.svg" alt="UZ" className="w-6 h-4 sm:w-7 sm:h-5 mr-2 rounded shadow-sm" />
                <span className="font-semibold text-gray-700 dark:text-gray-300">+998</span>
              </div>
              <input
                type="text"
                placeholder="(99) 123 45 67"
                value={formatPhone(phone)}
                onChange={handlePhoneChange}
                className={`w-full px-4 py-3.5 text-lg focus:outline-none bg-transparent ${darkMode ? "text-white placeholder-gray-500" : "text-gray-800 placeholder-gray-400"
                  }`}
              />
            </div>
          </div>

          {/* Parol */}
          <div className="relative group">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Parolni kiriting (aniq 6 ta belgi)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={6}
              className={`w-full px-5 py-4 pr-14 text-lg rounded-2xl border-2 transition-all duration-300 focus:outline-none ${darkMode
                ? "border-gray-700 focus:border-blue-500 bg-[#0f2f66]/50 text-white placeholder-gray-500"
                : "border-gray-300 focus:border-blue-500 bg-white text-gray-800 placeholder-gray-400"
                }`}
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-gray-700/20 transition-colors"
            >
              {showPass ? <EyeOff size={24} className="text-gray-500" /> : <Eye size={24} className="text-gray-500" />}
            </button>
          </div>

          {/* Kirish tugmasi */}
          <button
            type="submit"
            className="w-full py-4.5 mt-8 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-[1.02] active:scale-100"
          >
            Kirish
          </button>
        </form>

        {/* Ro'yxatdan o'tish */}
        <p className={`text-center mt-8 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          Hisobingiz yo'qmi?{" "}
          <span
            onClick={() => navigate("/register")}
            className="font-semibold text-blue-500 hover:text-blue-400 cursor-pointer transition-colors hover:underline"
          >
            Ro'yxatdan o'tish
          </span>
        </p>
      </div>
    </div>
  );
}