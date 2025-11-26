import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import heroImg from "../assets/hero-phone.jpg"; // replace with your image

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white overflow-hidden relative">
      {/* Decorative blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-400 opacity-20 rounded-full blur-3xl"></div>

      {/* Left content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-lg mt-20 md:mt-0 z-10"
      >
        <h1 className="text-7xl md:text-6xl font-bold mb-6 leading-tight">
          Your Personal <span className="text-yellow-300">AI MoodMate</span> 💫
        </h1>
        <p className="text-xl mb-8 opacity-90">
          Let your emotions guide you. MoodMate detects your mood using your
          webcam or text — and suggests music, quotes, and activities to match
          your vibe 🎧💭
        </p>
        <button onClick={()=>navigate("/mood")} className="px-8 py-3 bg-white text-pink-600 font-semibold rounded-full shadow-lg hover:scale-105 transition-transform">
          Try MoodMate Now
        </button>
      </motion.div>

      {/* Right image */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="mt-10 md:mt-0 z-10"
      >
        <img
          src={heroImg}
          alt="MoodMate App"
          className="w-[360px] md:w-[480px] drop-shadow-2xl rounded-3xl"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
