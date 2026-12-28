"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const Photo = ({ className = "w-[150px] h-[150px]" }) => {
  const reduced = useReducedMotion();
  return (
    <div className={`relative shrink-0 ${className}`}>
      <div className="absolute inset-[7%] rounded-full overflow-hidden">
        <Image src="/assets/photo.jpeg" priority fill sizes="220px" alt="Hafiz Abdulkareem" className="object-cover object-[50%_30%]" />
      </div>
      <motion.svg className="absolute inset-0 w-full h-full" fill="transparent" viewBox="0 0 506 506" aria-hidden="true">
        <motion.circle
          cx="253"
          cy="253"
          r="246"
          stroke="#00ff99"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ strokeDasharray: "24 10 0 0" }}
          animate={
            reduced
              ? {}
              : { strokeDasharray: ["15 120 25 25", "16 25 92 72", "4 250 22 22"], rotate: [120, 360] }
          }
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        />
      </motion.svg>
    </div>
  );
};

export default Photo;
