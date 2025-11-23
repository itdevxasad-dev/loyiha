import React from "react";
import Logo from "../assets/icons/Devpath__logo.png";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-14 pb-8 mt-10">
      <div className="container mx-auto px-4">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Logo + Info */}
          <div>
            <div className="flex items-center gap-3">
              <img src={Logo} width={70} alt="DevPath Logo" />
              <h2 className="text-2xl font-bold text-white">DevPath</h2>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              Zamonaviy IT bilimlarini eng sifatli va qulay tarzda o‘rgatamiz.
              Dasturchilar uchun zamonaviy platforma.
            </p>
            <p className="mt-4 text-sm text-gray-400">
              Tashkent, Uzbekistan
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Kompaniya</h3>
            <ul className="space-y-2">
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Biz haqimizda</a>
              </li>
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Jamoa</a>
              </li>
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Blog</a>
              </li>
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Aloqa</a>
              </li>
            </ul>

          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Kurslar</h3>
            <ul className="space-y-2">
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Frontend</a>
              </li>
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Backend</a>
              </li>
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">UI/UX Dizayn</a>
              </li>
              <li className="hover:translate-x-1 hover:text-white duration-200">
                <a className="duration-200" href="#">Mobil Dasturlash</a>
              </li>
            </ul>

          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Yangiliklar</h3>
            <p className="text-sm text-gray-400 mb-3">
              Eng so‘nggi yangiliklar va chegirmalardan habardor bo‘ling.
            </p>

            <div className="flex items-center">
              <input
                type="email"
                placeholder="Emailingizni yozing"
                className="w-full px-3 py-2 bg-gray-800 text-white rounded-l-lg outline-none"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-r-lg hover:opacity-90 duration-200">
                Yuborish
              </button>
            </div>

            {/* Social icons */}
            <div className="flex gap-4 mt-5 text-xl">
              <a href="#" className="hover:text-white duration-200"><i className="fa-brands fa-telegram"></i></a>
              <a href="#" className="hover:text-white duration-200"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="hover:text-white duration-200"><i className="fa-brands fa-youtube"></i></a>
              <a href="#" className="hover:text-white duration-200"><i className="fa-brands fa-github"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-10 border-t border-gray-700 pt-5 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} DevPath — Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
