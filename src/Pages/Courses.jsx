import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

function Courses() {
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "HTML",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKYz7xOr46_1I7TzD1i2cKLv3ijvZysdZJLw&s",
    },
    {
      id: 2,
      title: "CSS",
      img: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
    },
    {
      id: 3,
      title: "JavaScript",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
    },
    {
      id: 4,
      title: "Python",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    },
  ];

  const handleCourseClick = (id) => {
    navigate(`/courses/${id}`);
  };

  return (
    <div className="container mx-auto p-[20px]">
      <div className="flex items-center  gap-[10px] mb-[30px]">
        <h1 className="text-4xl  font-bold text-gray-900 mb-[40px] mt-[100px]">Kurslarimiz</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 mb-[180px] md:grid-cols-4 gap-8">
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
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
