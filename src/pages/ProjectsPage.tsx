import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const projects = [
  { id: 1, title: "Epic Cinematic Trailer", videoId: "dQw4w9WgXcQ" },
  { id: 2, title: "Music Video Production", videoId: "9bZkp7q19f0" },
  { id: 3, title: "Commercial Edit", videoId: "kJQP7kiw5Fk" },
  { id: 4, title: "Documentary Short", videoId: "aqz-KE-bpKQ" },
  { id: 5, title: "Brand Story", videoId: "hTWKbfoikeg" },
  { id: 6, title: "Event Highlight Reel", videoId: "ZZ5LpwO-An4" },
];

export default function ProjectsPage() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen bg-black py-20 px-6 overflow-hidden">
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
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.h2
          className="text-6xl md:text-7xl font-bold text-white text-center mb-16 font-['Montserrat']"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-red-600">FEATURED</span> PROJECTS
        </motion.h2>

        {/* 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative aspect-video bg-[#111111] rounded-lg overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              {/* YouTube embed */}
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${project.videoId}`}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              {/* Red neon glow on hover */}
              <motion.div
                className="absolute inset-0 pointer-events-none rounded-lg"
                initial={{ boxShadow: "0 0 0px rgba(255, 0, 0, 0)" }}
                whileHover={{
                  boxShadow: "0 0 30px rgba(255, 0, 0, 0.8), inset 0 0 30px rgba(255, 0, 0, 0.2)",
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Title overlay */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white font-bold text-lg font-['Montserrat']">
                  {project.title}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
