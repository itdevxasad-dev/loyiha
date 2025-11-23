import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

function Home() {
  const navigate = useNavigate();

  const courses = [
    { id: 1, title: "HTML", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKYz7xOr46_1I7TzD1i2cKLv3ijvZysdZJLw&s" },
    { id: 2, title: "CSS", img: "https://cdn-icons-png.flaticon.com/512/732/732190.png" },
    { id: 3, title: "JavaScript", img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" },
    { id: 4, title: "Python", img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png" },
  ];

  const handleCourseClick = (id) => {
    navigate(`/courses/${id}`);
  };

  return (
    <div className="container mx-auto">
      <section className="rounded-b-[10px] bg-gradient-to-br from-blue-50 to-indigo-100 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          DevPath — ITni Onlayn va Oson O‘rganing
        </h1>
        <p className="text-[40px] w-[900px] m-auto md:text-xl text-gray-700 mb-8 leading-relaxed">
          IT sohasiga kirishni istaganlar uchun qulay platforma.
          <span className="font-semibold text-blue-600"> O‘zbek tilidagi amaliy kurslar</span>,
          oson tushunarli darslar va boshlovchilar uchun to‘liq yo‘l xaritasi.
        </p>
      </section>

      <section className="py-16 group transition-all rounded-xl px-4">
        <div className="flex gap-[20px] items-center mb-8">
          <h2
            onClick={() => navigate("/courses")}
            className="text-3xl md:text-4xl font-bold cursor-pointer"
          >
            Kurslarimiz
          </h2>
          <FiArrowRight
            onClick={() => navigate("/courses")}
            className="cursor-pointer text-2xl mt-[5px] text-gray-500 hover:text-blue-600 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => handleCourseClick(course.id)}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transform hover:scale-105 transition-all"
            >
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-48 object-contain p-6 bg-gray-100"
              />
              <div className="p-4 text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {course.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
