"use client";
import React, { useState } from "react";
import Orb from "./Orb";
import { FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [hovering, setHovering] = useState(false);

  return (
    <div
      id="contacts"
      className="relative w-full h-screen flex items-center justify-center bg-black text-white"
    >
      {/* Orb Background */}
      <div className="absolute inset-0 z-0">
        <Orb
          hue={260}
          hoverIntensity={2}
          rotateOnHover={true}
          forceHoverState={false}
          onHoverChange={setHovering} // 🔹 Track hover
        />
      </div>

      {/* Foreground Content */}
      <motion.div
        className="z-10 text-center space-y-6"
        animate={{
          y: hovering ? -15 : 0, // 🔹 Move up on hover
          scale: hovering ? 1.05 : 1,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <h2 className="text-4xl font-bold">Contact Me</h2>
        <div className="flex justify-center space-x-6 text-3xl">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/gpta_saurabh/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-400 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="mailto:saurabhgpta2022@gmail.com"
            className="hover:text-yellow-400 transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactSection;
