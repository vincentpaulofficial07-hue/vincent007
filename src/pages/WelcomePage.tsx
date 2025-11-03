import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function WelcomePage() {
  const navigate = useNavigate();
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Animated particle background */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-red-600 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Glitch overlay effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-red-900/10"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        {/* Main headline with glitch effect */}
        <motion.h1
          className="text-7xl md:text-9xl font-bold text-white mb-8 font-['Montserrat']"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            animate={{
              textShadow: [
                "0 0 20px rgba(255, 0, 0, 0.8)",
                "0 0 40px rgba(255, 0, 0, 0.6)",
                "0 0 20px rgba(255, 0, 0, 0.8)",
              ],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            VINCENT
          </motion.span>
        </motion.h1>

        {/* Sequential subtaglines */}
        <motion.p
          className="text-2xl md:text-4xl text-gray-300 mb-4 font-['Montserrat']"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Cinematic Video Editor
        </motion.p>

        <motion.p
          className="text-xl md:text-2xl text-gray-400 mb-4 font-['Montserrat']"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          Crafting Visual Stories That Command Attention
        </motion.p>

        <motion.p
          className="text-lg md:text-xl text-gray-500 mb-12 font-['Montserrat']"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          Where Every Frame Tells a Story
        </motion.p>

        {/* Glowing CTA button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.6, duration: 0.6 }}
        >
          <Button
            onClick={() => navigate("/hero")}
            className="relative bg-red-600 hover:bg-red-700 text-white text-xl px-12 py-8 rounded-lg font-bold font-['Montserrat'] overflow-hidden group"
          >
            <motion.span
              className="absolute inset-0 bg-red-500"
              animate={{
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="relative z-10">ENTER THE UNIVERSE</span>
            <motion.div
              className="absolute inset-0 rounded-lg"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(255, 0, 0, 0.5)",
                  "0 0 40px rgba(255, 0, 0, 0.8)",
                  "0 0 20px rgba(255, 0, 0, 0.5)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
