import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Stethoscope } from "lucide-react";

function Navbar({ initialScrolled = false }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(initialScrolled);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${scrolled ? 'bg-[#01040f]/90 backdrop-blur-2xl border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-[#00e5ff10] border border-[#00e5ff30] rounded-xl flex items-center justify-center group-hover:border-[#00e5ff] transition-all">
            <Stethoscope className="text-[#00e5ff] w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tighter uppercase italic">
            RESPIRE<span className="text-[#00e5ff] not-italic">.AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-xs font-bold uppercase tracking-widest hover:text-[#00e5ff] transition-colors">Home</Link>
          <Link to="/dashboard" className="text-xs font-bold uppercase tracking-widest hover:text-[#00e5ff] transition-colors">Dashboard</Link>
          <Link to="/detector" className="text-xs font-bold uppercase tracking-widest text-[#00e5ff] hover:brightness-125 transition-all">Detector</Link>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-[#01040f] p-6 md:hidden"
          >
            <Link to="/">Home</Link><br />
            <Link to="/dashboard">Dashboard</Link><br />
            <Link to="/detector">Detector</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;