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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[76px] left-0 right-0 bottom-0 bg-[#01040f]/95 backdrop-blur-2xl md:hidden z-40 border-t border-white/5 flex flex-col pt-12 pb-8 px-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 text-center">
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-widest text-white hover:text-[#00e5ff] py-4 border-b border-white/5 transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/dashboard" 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-widest text-white hover:text-[#00e5ff] py-4 border-b border-white/5 transition-colors"
              >
                Dashboard
              </Link>
              <Link 
                to="/detector" 
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-black uppercase tracking-widest text-[#00e5ff] py-4 border-b border-white/5 transition-colors"
              >
                Detector
              </Link>
            </div>
            
            <div className="mt-auto pt-8 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-600">
                Respire.AI Clinical Systems
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;