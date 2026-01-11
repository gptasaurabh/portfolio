"use client";
import { motion } from "framer-motion";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import {
  Navigation,
  Pagination,
  EffectCoverflow,
  Autoplay,
} from "swiper/modules";

// Utility to join classNames
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const CarouselSkills = ({
  skills,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  spaceBetween = 40,
}) => {
  const css = `
  .Carousal_Skills {
    padding-bottom: 90px !important;
  }
  
  /* Pagination Dots - pill style */
  .swiper-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    bottom: 20px !important;
  }
  
  .swiper-pagination-bullet {
    width: 10px;
    height: 10px;
    background: #4b5563; /* gray-600 */
    border-radius: 9999px;
    opacity: 0.7;
    transition: all 0.4s ease;
  }
  
  .swiper-pagination-bullet-active {
    width: 30px; /* stretches to pill */
    height: 10px;
    background: linear-gradient(135deg, #6366f1, #9333ea); /* indigo → violet */
    opacity: 1;
    box-shadow: 0 0 12px rgba(99, 102, 241, 0.7);
  }
  
  /* Background blobs */
  .bg-blur {
    position: absolute;
    border-radius: 50%;
    filter: blur(140px);
    opacity: 0.6;
    z-index: 0;
  }
  .bg-orange {
    background: #ff7a18;
    width: 400px;
    height: 400px;
    top: 10%;
    left: -10%;
  }
  .bg-blue {
    background: #2563eb;
    width: 450px;
    height: 450px;
    bottom: 10%;
    right: -10%;
  }
  .bg-purple {
    background: #9333ea;
    width: 300px;
    height: 300px;
    bottom: -5%;
    left: 40%;
  }
  
  /* Align navigation arrows to middle */
  .swiper-button-next,
  .swiper-button-prev {
    top: 50% !important;
    transform: translateY(-50%);
    color: #6366f1;
  }
  `;

  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className={cn("w-3xl relative z-10", className)}
    >
      <style>{css}</style>

      <Swiper
        spaceBetween={spaceBetween}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={loop}
        slidesPerView={2.3}
        speed={800}
        autoplay={{
          delay: 750, // 2.5 seconds per slide
          disableOnInteraction: false, // keeps autoplay even after manual swipe
        }}
        coverflowEffect={{
          rotate: 10,
          slideShadows: true,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
        }}
        pagination={showPagination ? { clickable: true } : false}
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }
            : false
        }
        className="Carousal_Skills"
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
      >
        {skills.map((skill, index) => (
          <SwiperSlide
            key={index}
            className="!h-[380px] w-full flex items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-gray-800/40 to-gray-900/30 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 h-full w-[90%] flex flex-col justify-center text-center hover:shadow-indigo-500/30 transition-all duration-700 ease-in-out"
            >
              {skill.image && (
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="h-28 w-28 object-contain mx-auto mb-4 shadow-md"
                />
              )}
              <h2 className="text-2xl font-bold text-white mb-2">
                {skill.name}
              </h2>
              {skill.subtitle && (
                <h3 className="text-base text-indigo-300 font-semibold mb-3">
                  {skill.subtitle}
                </h3>
              )}
              <p className="text-sm text-gray-300 opacity-90 leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          </SwiperSlide>
        ))}

        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden">
              {/* Right Arrow */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-indigo-400 hover:text-indigo-200 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
            <div className="swiper-button-prev after:hidden">
              {/* Left Arrow */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-indigo-400 hover:text-indigo-200 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

const MySkillset = () => {
  const skills = [
    {
      id: "1",
      name: "HTML",
      subtitle: "Markup Language",
      description: "Structure the web with semantic HTML.",
      image: "/images/html.png",
    },
    {
      id: "2",
      name: "CSS",
      subtitle: "Style Sheets",
      description: "Design beautiful, responsive layouts.",
      image: "/images/css.png",
    },
    {
      id: "3",
      name: "JavaScript",
      subtitle: "Programming Language",
      description: "Add interactivity and dynamic features.",
      image: "/images/javascript.png",
    },
    {
      id: "4",
      name: "ReactJS",
      subtitle: "Frontend Library",
      description: "Build dynamic and interactive UIs.",
      image: "/images/react.png",
    },
    {
      id: "5",
      name: "Redux",
      subtitle: "State Management",
      description: "Manage global app state with ease.",
      image: "/images/redux.png",
    },
    {
      id: "6",
      name: "Tailwind CSS",
      subtitle: "Utility-First CSS",
      description: "Build responsive designs faster.",
      image: "/images/tailwind.png",
    },
    {
      id: "7",
      name: "Node.js",
      subtitle: "Backend Runtime",
      description: "Scalable backend applications.",
      image: "/images/node.png",
    },
    {
      id: "8",
      name: "Express",
      subtitle: "Backend Framework",
      description: "Simplify server-side development.",
      image: "/images/express.png",
    },
    {
      id: "9",
      name: "MongoDB",
      subtitle: "NoSQL Database",
      description: "Store and manage JSON-like data.",
      image: "/images/mongodb.png",
    },
    {
      id: "10",
      name: "Postman",
      subtitle: "API Testing",
      description: "Test and debug REST APIs.",
      image: "/images/postman.png",
    },
    {
      id: "11",
      name: "C++",
      subtitle: "Programming Language",
      description: "High-performance applications.",
      image: "/images/cpp.png",
    },
    {
      id: "12",
      name: "C",
      subtitle: "Programming Language",
      description: "Low-level programming fundamentals.",
      image: "/images/c.png",
    },
    {
      id: "13",
      name: "Docker",
      subtitle: "Containerization",
      description: "Deploy apps in isolated containers.",
      image: "/images/docker.png",
    },
  ];

  return (
    <section
      id="experience"
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white overflow-hidden"
    >
      {/* Background Blobs */}
      <div className="bg-blur bg-orange"></div>
      <div className="bg-blur bg-blue"></div>
      <div className="bg-blur bg-purple"></div>

      <div className="container mx-auto px-6 flex flex-col items-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12"
        >
          My <span className="text-indigo-400">Skillset</span>
        </motion.h2>

        <CarouselSkills
          skills={skills}
          showPagination={true}
          showNavigation={true}
          loop={true}
        />
      </div>
    </section>
  );
};

export { MySkillset };
