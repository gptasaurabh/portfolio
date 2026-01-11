"use client";
import { motion } from "framer-motion";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { Navigation, Pagination, EffectCoverflow, Autoplay } from "swiper/modules";
import LightRays from "./LightRays";

// Utility to join classNames
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const CarouselAchievements = ({
  achievements,
  className,
  showPagination = true,
  showNavigation = true,
  loop = true,
  spaceBetween = 40,
}) => {
  const css = `
    .Carousal_Achievements {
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
      background: linear-gradient(135deg, #facc15, #f59e0b); /* yellow → orange */
      opacity: 1;
      box-shadow: 0 0 12px rgba(250, 204, 21, 0.7);
    }

    /* Align navigation arrows to middle */
    .swiper-button-next,
    .swiper-button-prev {
      top: 50% !important;
      transform: translateY(-50%);
      color: #facc15;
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
        loopedSlides={achievements.length} // ✅ critical for infinite loop
        slidesPerView={2.3}
        speed={800}
        autoplay={{
          delay: 1200,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          slideShadows: true,
          stretch: 0,
          depth: 100,
          modifier: 2.5,
        }}
        pagination={showPagination ? { clickable: true } : false}
        navigation={
          showNavigation
            ? { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }
            : false
        }
        className="Carousal_Achievements"
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
      >
        {achievements.map((item, index) => (
          <SwiperSlide
            key={index}
            className="!h-[380px] w-full flex items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-gray-800/40 to-gray-900/30 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 h-full w-[90%] flex flex-col justify-center text-center hover:shadow-yellow-500/30 transition-all duration-700 ease-in-out"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-28 w-28 object-contain mx-auto mb-4 shadow-md rounded-lg"
                />
              )}
              <h2 className="text-2xl font-bold text-yellow-400 mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-gray-300 opacity-90 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          </SwiperSlide>
        ))}

        {showNavigation && (
          <div>
            <div className="swiper-button-next after:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-yellow-400 hover:text-yellow-200 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="swiper-button-prev after:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-yellow-400 hover:text-yellow-200 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

const MyAchievements = () => {
  const achievements = [
    { id: 1, title: "All India Rank 3", description: "Achieved AIR 3 in a JMI MCA all india entrance examination.", image: "/images2/air3.jpg" },
    { id: 2, title: "Gold Medalist", description: "Secured Gold in district level mathematics olympiad.", image: "/images2/goldmedal.jpg" },
    { id: 3, title: "Silver Medalist", description: "Secured Silver in state level mathematics olympiad.", image: "/images2/silvermedal.jpg" },
    { id: 4, title: "AIR 211 in NIMCET", description: "Achieved AIR 211 in NIMCET entrance examination.", image: "/images2/air211.jpg" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white overflow-hidden py-16">
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#FFAA01"
          lightSpread={0.3}
          distortion={0.0}
          rayLength={1.2}
          pulsating={false}
        />
      </div>

      <div className="container mx-auto px-6 flex flex-col items-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12"
        >
          My <span className="text-yellow-400">Achievements</span>
        </motion.h2>

        <CarouselAchievements achievements={achievements} />
      </div>
    </section>
  );
};

export default MyAchievements;
