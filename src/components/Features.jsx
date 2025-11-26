import React from "react";
import { motion } from "framer-motion";
import { Music, Smile, HeartPulse } from "lucide-react";

const features = [
  {
    icon: <Smile size={40} />,
    title: "Mood Detection",
    desc: "Analyze your mood through facial expressions or text input in seconds.",
  },
  {
    icon: <Music size={40} />,
    title: "Song Suggestions",
    desc: "Get Spotify-powered playlists that fit your emotional state perfectly.",
  },
  {
    icon: <HeartPulse size={40} />,
    title: "Quotes & Positivity",
    desc: "Receive uplifting quotes or relaxing activities to lift your day.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-gray-50 text-gray-800 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold mb-16"
      >
        What Makes MoodMate Special?
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-12 px-10 max-w-6xl mx-auto">
        {features.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all"
          >
            <div className="flex justify-center text-pink-500 mb-4">{item.icon}</div>
            <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
            <p className="opacity-80">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
