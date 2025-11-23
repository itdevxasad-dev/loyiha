import React, { useState, useEffect } from "react";
import { User, Mail, Phone, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const changePassword = () => {
    if (oldPass !== user.password) {
      setMessage("Eski parol noto‘g‘ri!");
      return;
    }

    if (newPass.length !== 6) {
      setMessage("Yangi parol aniq 6 ta belgidan iborat bo‘lishi kerak!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    const userIndex = users.findIndex(u => u.phone === user.phone);

    if (userIndex === -1) {
      setMessage("Xatolik: Foydalanuvchi topilmadi!");
      return;
    }

    users[userIndex].password = newPass;
    localStorage.setItem("users", JSON.stringify(users));

    const updatedUser = { ...user, password: newPass };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    setUser(updatedUser);

    setMessage("Parol muvaffaqiyatli o‘zgartirildi!");

    setTimeout(() => {
      localStorage.removeItem("currentUser");

      navigate("/login", {
        state: {
          autoFillPhone: user.phone.replace("998", ""),
          autoFillPassword: newPass
        }
      });
    }, 1500);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f4f7fb] flex">
      <div className="w-64 bg-white shadow-md p-6 hidden md:block">
        <h2 className="font-bold text-xl mb-6 text-gray-800">Profil</h2>
        <ul className="space-y-4">
          <SidebarItem label="Ma'lumotlarim" active />
          <SidebarItem label="Tajribalarim" />
          <SidebarItem label="Sertifikatlarim" />
          <SidebarItem label="Qurilmalarim" />
        </ul>
      </div>

      <div className="flex-1 p-6 md:p-10">
        <div className="bg-white rounded-3xl shadow-lg p-10 relative">
          <div className="absolute -top-14 left-1/2 -translate-x-1/2">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-4xl font-bold shadow-xl">
              {user.firstName[0]}{user.lastName[0]}
            </div>
          </div>
          <div className="pt-20 text-center">
            <h1 className="text-2xl font-bold text-gray-800">{user.fullName}</h1>
            <p className="text-gray-500 mt-1">DevPath talaba</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg mt-10 p-10 space-y-6">
          <InfoItem icon={<User />} label="Ism" value={user.firstName} />
          <InfoItem icon={<User />} label="Familiya" value={user.lastName} />
          <InfoItem icon={<Mail />} label="Email" value={user.email} />
          <InfoItem icon={<Phone />} label="Telefon" value={`+${user.phone}`} />
          <InfoItem
            icon={<Lock />}
            label="Parolni o‘zgartirish"
            extra
            onClick={() => {
              setShowModal(true);
              setMessage("");
              setOldPass("");
              setNewPass("");
              setShowNewPass(false);
            }}
          />
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
              Parolni o‘zgartirish
            </h2>

            <div className="relative mb-5">
              <input
                type="password"
                placeholder="Eski parol"
                className="w-full px-5 py-4 pr-12 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 text-lg"
                value={oldPass}
                onChange={(e) => setOldPass(e.target.value)}
                maxLength={6}
              />
            </div>

            <div className="relative mb-6">
              <input
                type={showNewPass ? "text" : "password"}
                placeholder="Yangi parol (aniq 6 ta belgi)"
                className="w-full px-5 py-4 pr-14 border-2 border-blue-500 rounded-2xl focus:outline-none focus:border-blue-600 text-lg tracking-wider"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value.slice(0, 6))}  
                maxLength={6}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowNewPass(!showNewPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-blue-50 transition"
              >
                {showNewPass ? (
                  <EyeOff size={26} className="text-blue-600" />
                ) : (
                  <Eye size={26} className="text-blue-600" />
                )}
              </button>
              <div className="absolute -bottom-6 left-0 text-sm text-gray-500">
                {newPass.length}/6 belgi
              </div>
            </div>

            {message && (
              <div className={`text-center p-4 rounded-2xl font-medium text-lg mb-6 ${message.includes("muvaffaqiyatli")
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-red-100 text-red-700 border border-red-300"
                }`}>
                {message}
              </div>
            )}

            <div className="flex gap-4 justify-end mt-10">
              <button
                onClick={() => {
                  setShowModal(false);
                  setMessage("");
                  setOldPass("");
                  setNewPass("");
                  setShowNewPass(false);
                }}
                className="px-8 py-4 bg-gray-200 text-gray-700 rounded-2xl font-medium hover:bg-gray-300 transition"
              >
                Bekor qilish
              </button>
              <button
                onClick={changePassword}
                className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-medium hover:from-blue-700 hover:to-indigo-700 transition shadow-lg"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SidebarItem({ label, active }) {
  return (
    <li className={`px-6 py-3 rounded-xl cursor-pointer transition ${active ? "bg-blue-600 text-white font-medium" : "text-gray-700 hover:bg-gray-100"}`}>
      {label}
    </li>
  );
}

function InfoItem({ icon, label, value, extra, onClick }) {
  return (
    <div className="flex justify-between items-center border-b pb-5 last:border-0">
      <div className="flex items-center gap-4">
        <span className="p-3 bg-blue-100 text-blue-600 rounded-full">{icon}</span>
        <div>
          <p className="text-gray-500 text-sm">{label}</p>
          {!extra && <p className="text-gray-800 font-semibold text-lg">{value}</p>}
        </div>
      </div>
      {extra && (
        <button onClick={onClick} className="text-blue-600 font-medium hover:underline text-lg">
          O‘zgartirish
        </button>
      )}
    </div>
  );
}