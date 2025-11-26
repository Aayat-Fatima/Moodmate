import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-5 bg-transparent absolute top-0 left-0 w-full z-10">
      <h1 className="text-3xl font-bold text-white tracking-wide">MoodMate</h1>
      <div className="space-x-8 text-lg">
        <a href="#" className="text-white hover:text-yellow-300 transition">Home</a>
        <a href="#" className="text-white hover:text-yellow-300 transition">Features</a>
        <a href="#" className="text-white hover:text-yellow-300 transition">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
