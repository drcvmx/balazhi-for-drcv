import { motion } from "framer-motion";

const MarbleLogo = ({ className = "" }: { className?: string }) => {
  return (
    <motion.svg
      viewBox="0 0 60 60"
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Hexagonal frame inspired by marble veins */}
      <motion.polygon
        points="30,2 54,16 54,44 30,58 6,44 6,16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      
      {/* Inner geometric marble vein patterns */}
      <motion.path
        d="M30 10 L30 50"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      <motion.path
        d="M15 20 L45 40"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.path
        d="M45 20 L15 40"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
      />
      
      {/* Corner accents */}
      <motion.circle
        cx="30"
        cy="30"
        r="4"
        fill="currentColor"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      />
      
      {/* Subtle vein details */}
      <motion.path
        d="M18 30 Q 24 25, 30 30 Q 36 35, 42 30"
        stroke="currentColor"
        strokeWidth="0.6"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      />
    </motion.svg>
  );
};

export default MarbleLogo;
