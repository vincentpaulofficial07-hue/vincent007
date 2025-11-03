import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", label: "HOME" },
  { path: "/hero", label: "SHOWREEL" },
  { path: "/projects", label: "PROJECTS" },
  { path: "/contact", label: "CONTACT" },
];

export default function Navigation() {
  const location = useLocation();

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-red-900/20"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/">
            <motion.h1
              className="text-2xl font-bold text-white font-['Montserrat']"
              whileHover={{ scale: 1.05 }}
            >
              VINCENT<span className="text-red-600">.</span>
            </motion.h1>
          </Link>

          <div className="flex gap-8">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <motion.span
                  className={`text-sm font-bold font-['Montserrat'] ${
                    location.pathname === item.path
                      ? "text-red-600"
                      : "text-gray-400"
                  }`}
                  whileHover={{ color: "#FF0000", scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
