import React from "react";
import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="h-screen bg-gradient-to-b from-violet-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden"
    >
      {/* Left Section */}
      <div className="z-40 xl:mb-0 mb-[20%]">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
          }}
          className="text-5xl text-white md:text-7xl lg:text-8xl font-bold z-10 mb-6"
        >
          Building Fast <br /> Reliable Results
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1.6,
            duration: 1.5,
          }}
          className="text-xl md:text-xl lg:text-xl text-purple-200 max-w-2xl"
        >
          <b>Hi, I’m Saurabh 👋</b> <br />
          <br /> I’m a Full Stack Developer with an MCA from NIT Allahabad. I
          specialize in building responsive, scalable web applications — from
          sleek, interactive front-ends to secure, high-performance back-ends.
          Passionate about clean code, problem-solving, and creating seamless
          digital experiences.
        </motion.p>
      </div>

      {/* Right Section - Responsive size, same position */}
      <Spline
        className="absolute xl:right-[-28%] right-0 
    w-[90px] h-[140px]       /* very slim on extra-small screens */
    sm:w-[150px] sm:h-[220px] /* small phones */
    md:w-[250px] md:h-[380px] /* tablets */
    lg:w-[350px] lg:h-[520px] /* laptops */
    xl:w-[480px] xl:h-[700px] /* desktops */
  "
        scene="https://prod.spline.design/whP6myBTWeoS5McB/scene.splinecode"
      />
    </section>
  );
};

export default HeroSection;
