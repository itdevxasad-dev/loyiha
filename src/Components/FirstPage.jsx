import React, { useState } from "react";
import { Link } from "react-router-dom";

function FirstPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`relative w-full min-h-screen overflow-hidden transition-all duration-500 
      ${darkMode ? "bg-[#021e42] text-white" : "bg-gradient-to-br from-blue-50 to-blue-300 text-gray-800"}
      `}
    >
      {/* Toggle + Kirish */}
      <div className="relative p-6 flex justify-end items-center gap-3 z-10">

        {/* Toggle Icon */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition shadow"
        >
          {darkMode ? "🌙" : "☀️"}
        </button>

        <Link
          to="/login"
          className={`px-7 py-2 rounded-xl text-lg font-semibold transition shadow-md
          ${darkMode ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-blue-600 text-white hover:bg-blue-700"}
        `}
        >
          Kirsh
        </Link>
      </div>

      {/* Title */}
      <div className="relative flex flex-col items-center justify-center text-center px-6 z-10">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          <span className="text-blue-500">DevPath</span> Online Ta’lim Platformasi
        </h1>

        <p className={`text-lg md:text-xl max-w-[700px] leading-relaxed mb-12 
          ${darkMode ? "text-gray-300" : "text-gray-700"}`}
        >
          Biz sizga IT va Ingliz tili bo‘yicha zamonaviy, amaliy, real loyihalar asosida tuzilgan
          kuchli dasturlarni taqdim etamiz. O‘qishni bugunoq boshlang!
        </p>
      </div>

      <div className="relative w-full max-w-[1200px] mx-auto grid md:grid-cols-2 gap-7 px-6 mb-20 z-10">

        <div
          className={`p-6 rounded-2xl shadow-lg border transition 
          ${darkMode 
            ? "bg-[#02244f] border-[#052d66] hover:shadow-blue-900" 
            : "bg-white border-gray-200 hover:shadow-xl"
          }`}
        >
          <h3 className="text-2xl font-semibold text-blue-500 mb-2">
            IT Kurslari 👨‍💻
          </h3>

          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-2`}>
            Frontend, Backend, Python, Mobile dasturlash va yana ko‘plab amaliy kurslar.
          </p>

          <p className="text-blue-400 font-medium mt-2 cursor-pointer hover:underline">
            0 dan professionalgacha !
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow-lg border transition 
          ${darkMode 
            ? "bg-[#02244f] border-[#052d66] hover:shadow-blue-900" 
            : "bg-white border-gray-200 hover:shadow-xl"
          }`}
        >
          <h3 className="text-2xl font-semibold text-blue-500 mb-2">
            Ingliz Tili 📚
          </h3>

          <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-2`}>
            Speaking, Listening, Reading va Writing bo‘yicha zamonaviy ta’lim uslubida.
          </p>

          <p className="text-blue-400 font-medium mt-2 cursor-pointer hover:underline">
            IELTS tayyorlov ham mavjud
          </p>
        </div>
      </div>

      <div className="relative w-full flex justify-center pb-20 z-10">
        <Link
          to="/login"
          className={`px-10 py-4 rounded-xl text-xl font-semibold shadow-xl transition
            ${darkMode ? "bg-blue-600 hover:bg-blue-700 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}
          `}
        >
          Kurslarni Boshlash
        </Link>
      </div>
    </div>
  );
}

export default FirstPage;
