import React, { useState, useEffect } from "react";
import Logo from "../assets/icons/Devpath__logo.png";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";

const cities = ["Toshkent", "Samarqand", "Buxoro", "Namangan", "Andijon", "Farg'ona", "Xorazm", "Qashqadaryo", "Surxondaryo", "Jizzax", "Navoiy", "Sirdaryo", "Qoraqalpog'iston"];

const TELEGRAM_BOT_TOKEN = "";
const TELEGRAM_CHAT_ID = "-1001234567890";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(cities[0]);
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("darkmode") === "true";
    (saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkmode", String(newMode));
    document.documentElement.classList.toggle("dark", newMode);
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 9);
    if (!digits) return "";
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 5) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
  };

  const getOperator = (code) => {
    const operators = {
      "90": "Beeline", "91": "Beeline",
      "93": "Ucell", "94": "Ucell",
      "99": "Uzmobile / Mobiuz", "88": "Mobiuz",
      "77": "Humans", "33": "Humans",
      "95": "Uzmobile", "97": "Ucell", "98": "Beeline"
    };
    return operators[code] || "Noma'lum";
  };

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
    setPhone(digits);
  };

  const sendToTelegram = async (text) => {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text, parse_mode: "HTML" })
      });
    } catch (err) {
      console.log("Telegram xabari yuborilmadi:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validatsiya
    if (firstName.trim().length < 2) return setError("Ism kamida 2 harf");
    if (lastName.trim().length < 2) return setError("Familiya kamida 2 harf");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Email noto'g'ri");
    if (phone.length !== 9) return setError("Telefon to'liq emas (9 ta raqam)");

    // Parol — aniq 6 ta belgi
    if (password.length !== 6) return setError("Parol aniq 6 ta belgidan iborat bo'lishi kerak");
    if (confirm.length !== 6) return setError("Parolni tasdiqlash ham aniq 6 ta belgi bo'lishi kerak");
    if (password !== confirm) return setError("Parollar mos emas");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const fullPhone = "998" + phone;

    if (users.find(u => u.phone === fullPhone || u.email === email)) {
      return setError("Bu telefon yoki email allaqachon ro'yxatdan o'tgan");
    }

    const operator = getOperator(phone.slice(0, 2));
    const now = new Date().toLocaleString("uz-UZ", { timeZone: "Asia/Tashkent" });

    const newUser = {
      id: Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      fullName: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      phone: fullPhone,
      operator,
      city,
      gender,
      password, // saqlaymiz
      registeredAt: now
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    // Telegramga xabar
    await sendToTelegram(
      `<b>Yangi foydalanuvchi!</b>

<b>Ism:</b> ${newUser.fullName}
<code>+${newUser.phone}</code> (${operator})
<i>${newUser.email}</i>
Shahar: ${newUser.city} | Jins: ${newUser.gender}
Vaqt: ${now}`
    );

    // Ro'yxatdan o'tgandan keyin Home ga o'tkazamiz
    navigate("/home");
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-8 transition-all duration-500 ${darkMode ? "bg-gradient-to-br from-[#0a1d37] to-[#021e42]" : "bg-gradient-to-br from-blue-50 to-indigo-100"
      }`}>
      <div className={`w-full max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl border transition-all duration-500 ${darkMode ? "bg-[#0c2a5b]/90 border-blue-900/50" : "bg-white/95 border-gray-200"
        }`}>
        <div className="flex justify-between items-center mb-8">
          <img src={Logo} alt="DevPath" className="h-12 sm:h-14 drop-shadow-lg" />
          <button onClick={toggleDarkMode} className={`p-3 rounded-full transition-all shadow-md ${darkMode ? "bg-blue-900/50 hover:bg-blue-800/70 text-yellow-400" : "bg-gray-200 hover:bg-gray-300 text-gray-700"
            }`}>
            {darkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>
        </div>

        <h2 className={`text-3xl sm:text-4xl font-bold text-center mb-8 ${darkMode ? "text-white" : "text-gray-800"}`}>
          Ro'yxatdan o'tish
        </h2>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-400 text-center font-medium animate-pulse text-sm sm:text-base">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" placeholder="Ism" value={firstName} onChange={(e) => setFirstName(e.target.value)}
              className={`px-5 py-4 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"}`} />
            <input type="text" placeholder="Familiya" value={lastName} onChange={(e) => setLastName(e.target.value)}
              className={`px-5 py-4 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"}`} />
          </div>

          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
            className={`w-full px-5 py-4 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white placeholder-gray-400" : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"}`} />

          <div className={`flex items-center border-2 rounded-2xl overflow-hidden transition-all focus-within:border-blue-500 ${darkMode ? "border-gray-700 bg-[#0f2f66]/50" : "border-gray-300 bg-white"}`}>
            <div className="flex items-center px-3 sm:px-4 py-4">
              <img src="https://flagcdn.com/uz.svg" alt="UZ" className="w-6 h-4 sm:w-7 sm:h-5 mr-2 rounded shadow-sm" />
              <span className="font-semibold text-gray-700 dark:text-gray-300">+998</span>
            </div>
            <input
              type="text"
              placeholder="(99) 123 45 67"
              value={formatPhone(phone)}
              onChange={handlePhoneChange}
              className={`w-full px-4 py-4 text-lg focus:outline-none bg-transparent ${darkMode ? "text-white placeholder-gray-500" : "text-gray-800 placeholder-gray-400"}`}
            />
          </div>
          {phone.length >= 2 && (
            <p className="text-center text-sm font-medium text-blue-500 -mt-3 mb-3">
              Operator: {getOperator(phone.slice(0, 2))}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select value={city} onChange={(e) => setCity(e.target.value)}
              className={`px-5 py-4 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-800"}`}>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={gender} onChange={(e) => setGender(e.target.value)}
              className={`px-5 py-4 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-800"}`}>
              <option value="Erkak">Erkak</option>
              <option value="Ayol">Ayol</option>
            </select>
          </div>

          {/* Parol — faqat 6 ta belgi */}
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Parol (aniq 6 ta belgi)"
              value={password}
              onChange={(e) => setPassword(e.target.value.slice(0, 6))}
              maxLength={6}
              className={`w-full px-5 py-4 pr-14 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white placeholder-gray-500" : "bg-white border-gray-300 text-gray-800 placeholder-gray-400"}`}
            />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-700/20 rounded-lg transition">
              {showPass ? <EyeOff size={24} className="text-gray-500" /> : <Eye size={24} className="text-gray-500" />}
            </button>
          </div>

          {/* Tasdiqlash — ham 6 ta belgi */}
          <input
            type="password"
            placeholder="Parolni tasdiqlang (6 ta belgi)"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value.slice(0, 6))}
            maxLength={6}
            className={`w-full px-5 py-4 rounded-2xl border-2 focus:outline-none focus:border-blue-500 transition-all ${darkMode ? "bg-[#0f2f66]/50 border-gray-700 text-white placeholder-gray-500" : "bg-white border-gray-300 text-gray-800 placeholder-gray-400"}`}
          />

          <button type="submit"
            className="w-full py-4.5 mt-6 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-2xl shadow-lg transform transition-all duration-200 hover:scale-[1.02] active:scale-100">
            Ro'yxatdan o'tish
          </button>
        </form>

        <p className={`text-center mt-8 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          Hisobingiz bormi?{" "}
          <span onClick={() => navigate("/login")} className="font-semibold text-blue-500 hover:text-blue-400 cursor-pointer transition hover:underline">
            Kirish
          </span>
        </p>
      </div>
    </div>
  );
}