import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiUsers, FiClock, FiPlayCircle, FiCalendar, FiStar } from "react-icons/fi";

const courses = [
  {
    id: 1,
    title: "Jira Clone - Nuxt JS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg",
    description: "NuxtJS to'liq kurs o'zbek tilida, amaliy loyiha bilan. Jira kabi murakkab loyihani noldan yaratamiz.",
    students: 889,
    lessons: 12,
    price: "300 000 so'm",
    link: "DevPath Guruhi",
    learning: [
      "Vue.js va Nuxt.js Frameworklarni",
      "TypeScript bilan integratsiya",
      "Vue Query for Data Fetching",
      "Pinia State Management",
      "Tailwind CSS Styling",
      "User Authentication and Authorization",
    ],
    reviews: [
      { name: "Ali", rating: 5, comment: "Kurs juda foydali va amaliy! Loyiha real dunyoda ishlaydi." },
      { name: "Mali", rating: 4, comment: "O‘rganish oson va tushunarli. Rahmat!" },
      { name: "Sardor", rating: 5, comment: "Eng yaxshi NuxtJS kursi. Tavsiya qilaman!" },
    ],
  },
  {
    id: 2,
    title: "React + Firebase - E-commerce",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    description: "React va Firebase bilan to'liq savdo platformasi. Admin paneli, to'lov tizimi, autentifikatsiya.",
    students: 1204,
    lessons: 18,
    link: "DevPath Guruhiga qo‘shiling — IT bo‘yicha foydali ma’lumotlar, yangiliklar va yordam shu yerda.",
    price: "249 000 so'm",
    learning: [
      "React 18 va Hooks",
      "Firebase Auth & Firestore",
      "Stripe to'lov integratsiyasi",
      "Admin Dashboard",
      "Responsive UI/UX",
      "Deployment (Vercel)",
    ],
    reviews: [
      { name: "Gulnoza", rating: 5, comment: "Juda amaliy! Hozir o‘z do‘konimni yaratdim." },
      { name: "Jamshid", rating: 5, comment: "Eng yaxshi investitsiya!" },
    ],
  },
];

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === parseInt(id));

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-600">Kurs topilmadi</p>
      </div>
    );
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition mb-6 group"
        >
          <FiArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
          <span>Orqaga</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="relative">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-64 object-contain p-8 bg-gradient-to-br from-blue-50 to-indigo-100"
                />
                {course.price === "Bepul" ? (
                  <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Pullik
                  </span>
                ) : (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                    {course.price}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                {course.title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">{course.description}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <FiUsers className="w-5 h-5" />
                  <span className="text-sm font-medium">O'quvchilar</span>
                </div>
                <p className="text-xl font-bold text-gray-900">{course.students.toLocaleString()}</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 text-green-600 mb-1">
                  <FiPlayCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Darslar</span>
                </div>
                <p className="text-xl font-bold text-gray-900">{course.lessons}</p>
              </div>
            </div>
            <a
              target="_blank"
              href="https://t.me/+6r3osDN3dHc2NDUy"
              className="flex items-center gap-2 w-fit bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg"
                className="w-5 h-5"
              />
              DevPath Guruhiga qo‘shiling
            </a>



            <div className="pt-4">
              <button className="w-full md:w-auto bg-gradient-to-r mt-[15px] from-blue-600 to-indigo-600 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-3 group">
                <FiPlayCircle className="w-6 h-6 group-hover:animate-pulse" />
                {course.price === "Bepul" ? "Kursni  Boshlash" : "Kursga Yozilish"}
                <FiArrowLeft className="w-5 h-5 rotate-180 group-hover:translate-x-1 transition" />
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Nimalarni o'rganasiz?</h2>
              <ul className="space-y-3">
                {course.learning.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">O'quvchilar sharhlari</h2>
              <div className="space-y-4">
                {course.reviews.map((review, idx) => (
                  <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {review.name[0]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-gray-900">{review.name}</p>
                        <div className="flex gap-1">{renderStars(review.rating)}</div>
                      </div>
                      <p className="text-gray-600 text-sm">{review.comment}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;