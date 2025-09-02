import React from "react";
import { motion } from "framer-motion";

const Canva: React.FC = () => {
  const handleClick = () => {
    window.location.href = "https://creativeaglemedia.my.canva.site/";
  };
  return (
    <div className="flex flex-col items-center w-full">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="heading"
      >
        My <span className="text-orange">Canva Projects</span>
      </motion.h1>

      <button
        onClick={handleClick}
        className="mt-6 justify items-center px-4 py-2 bg-orange text-white rounded-xl hover:bg-blue-700 transition"
      >
        See my work
      </button>
    </div>
  );
};

export default Canva;
