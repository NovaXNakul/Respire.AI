import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid
} from "recharts";
import {
  Loader2,
  Upload
} from "lucide-react";

function Detector() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const fileInputRef = React.useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePredict = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:8000/predict", formData);
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const chartData = result
    ? [
      { name: "Benign", value: result.probabilities[0] * 100 },
      { name: "Malignant", value: result.probabilities[1] * 100 },
      { name: "Normal", value: result.probabilities[2] * 100 }
    ]
    : [];

  const cancerProb = result ? result.probabilities[1] : 0;

  return (
    <div className="min-h-screen bg-[#01040f] text-white font-sans">
      {/* --- BACKGROUND ANIMATION --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#00e5ff08] rounded-full blur-[140px] opacity-40" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.45]">
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00e5ff" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <Navbar scrolled={scrolled} />

      {/* 🔥 BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "radial-gradient(#00e5ff 0.5px, transparent 0.5px)",
            backgroundSize: "40px 40px"
          }}
        />

        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#00e5ff10] blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0088ff10] blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* 🔥 HEADER */}
        <div className="mb-16 max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-10 h-[1px] bg-[#00e5ff] opacity-50" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#00e5ff]">
              Neural Detection Engine
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black italic tracking-tighter uppercase leading-tight mb-4">
            CT{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00e5ff] to-[#0088ff] pr-4">
              DETECTOR
            </span>
          </h1>

          <p className="text-gray-400 font-medium text-lg max-w-3xl mx-auto">
            Upload a CT scan image for instant lung cancer prediction, heatmap analysis, and AI-powered diagnostic insights.
          </p>
        </div>

        {/* 🔥 UPLOAD CARD */}
        <div className="flex justify-center mb-16">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 max-w-5xl w-full">
            <div className="flex flex-col-reverse lg:flex-row items-center gap-8">
              <div className="lg:w-1/2 w-full bg-[#ffffff05] border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col items-center gap-6">
                <h3 className="font-black uppercase text-center text-xl">Upload Scan</h3>

                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={(e) => {
                    const f = e.target.files[0];
                    setFile(f);
                    setPreview(URL.createObjectURL(f));
                  }}
                  className="hidden"
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-20 h-20 bg-[#00e5ff10] hover:bg-[#00e5ff20] border-2 border-[#00e5ff30] hover:border-[#00e5ff] rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                >
                  <Upload className="w-10 h-10 text-[#00e5ff]" />
                </button>

                {file && (
                  <p className="text-sm text-[#00e5ff] font-semibold text-center">
                    {file.name}
                  </p>
                )}

                <button
                  onClick={handlePredict}
                  disabled={!file || loading}
                  className="px-8 py-4 sm:py-3 w-full sm:w-auto min-h-[48px] bg-[#00e5ff] text-black font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all"
                >
                  {loading ? <Loader2 className="animate-spin inline" /> : "Run Analysis"}
                </button>
              </div>

              <div className="lg:w-1/2 w-full bg-[#ffffff05] border border-white/10 rounded-3xl p-4">
                {preview ? (
                  <img src={preview} alt="CT Scan Preview" className="w-full h-72 object-cover rounded-3xl" />
                ) : (
                  <div className="h-72 flex items-center justify-center rounded-3xl border border-dashed border-white/20 text-gray-400 text-sm">
                    Upload a scan to preview it here
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 🔥 RESULT */}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

              {/* RESULT CARD */}
              <div className="bg-white/5 p-6 sm:p-10 rounded-3xl mb-10 text-center sm:text-left">
                <h2 className="text-3xl sm:text-4xl font-black uppercase">
                  {result.class?.toUpperCase()}
                </h2>
                <p className="text-[ffffff] text-xl sm:text-base font-bold drop-shadow-[0_0_10px_rgba(0,255,213,0.9)] mt-2 sm:mt-0">
                  <span className="hidden sm:inline">&nbsp;&nbsp;</span>{(result.confidence * 100).toFixed(2)}%
                </p>
              </div>

              {/* CHART */}
              <div className="bg-white/5 p-6 sm:p-10 rounded-3xl mb-10 overflow-hidden">
                <h3 className="text-xl font-black mb-6 uppercase tracking-wide text-center sm:text-left">Probability Distribution</h3>
                <div className="w-full overflow-x-auto custom-scrollbar">
                  <div className="min-w-[500px]">
                    <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 30, left: 120, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.1)" />
                    <XAxis type="number" stroke="#aaa" />
                    <YAxis dataKey="name" type="category" stroke="#aaa" tick={{ fill: '#00e5ff', fontSize: 14, fontWeight: 'bold' }} />
                    <Tooltip 
                      formatter={(value) => `${value.toFixed(2)}%`} 
                      contentStyle={{ backgroundColor: '#09090b', borderColor: '#00e5ff50', borderRadius: '12px', color: '#fff', boxShadow: '0 0 20px rgba(0, 229, 255, 0.1)' }}
                      itemStyle={{ color: '#00e5ff', fontWeight: 'bold' }}
                      labelStyle={{ color: '#aaa', fontWeight: 'bold' }}
                      cursor={{ fill: 'rgba(0, 229, 255, 0.15)' }} 
                    />

                    <Bar dataKey="value" label={{ position: 'right', fill: '#00ffd5', fontSize: 14, fontWeight: 'bold', formatter: (value) => `${value.toFixed(1)}%` }}>
                      {chartData.map((entry, index) => (
                        <Cell
                          key={index}
                          fill={
                            entry.name === "Malignant"
                              ? "#ef4444"
                              : entry.name === "Benign"
                                ? "#22c55e"
                                : "#3b82f6"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                </div>
                </div>
              </div>

              {/* FUTURISTIC RISK GAUGE */}
              <div className="bg-[#0b0f19]/80 backdrop-blur-md p-10 rounded-3xl mb-10 border border-[#00e5ff]/20 shadow-[0_0_40px_rgba(0,229,255,0.05)] relative overflow-hidden group">
                {/* Sci-Fi Background Elements */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#00e5ff]/50 to-transparent"></div>

                <h3 className="text-xl font-black mb-8 uppercase tracking-[0.2em] text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 relative z-10">
                  Risk Level Systems
                </h3>

                <div className="flex justify-center relative z-10">
                  <div className="relative w-80 h-48 sm:w-96 sm:h-56">
                    <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                      {/* Gradient Definitions */}
                      <defs>
                        <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#22c55e" />   {/* Green */}
                          <stop offset="40%" stopColor="#eab308" />  {/* Yellow */}
                          <stop offset="100%" stopColor="#ef4444" /> {/* Red */}
                        </linearGradient>
                        <filter id="gaugeGlow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="4" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Outer Tech Ring */}
                      <path
                        d="M 10 100 A 90 90 0 0 1 190 100"
                        fill="none"
                        stroke="#00e5ff"
                        strokeOpacity="0.1"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />

                      {/* Ticks */}
                      {[...Array(31)].map((_, i) => {
                        const angle = 180 - (i * 180) / 30; // 180 to 0
                        const angleRad = (angle * Math.PI) / 180;
                        const isMajor = i % 5 === 0;
                        const innerR = isMajor ? 62 : 68;
                        const outerR = 73;

                        const x1 = 100 + innerR * Math.cos(angleRad);
                        const y1 = 100 - innerR * Math.sin(angleRad);
                        const x2 = 100 + outerR * Math.cos(angleRad);
                        const y2 = 100 - outerR * Math.sin(angleRad);

                        return (
                          <line
                            key={`tick-${i}`}
                            x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke={isMajor ? "#00e5ff80" : "#ffffff20"}
                            strokeWidth={isMajor ? 1.5 : 0.5}
                          />
                        );
                      })}

                      {/* Background Track */}
                      <path
                        d="M 15 100 A 85 85 0 0 1 185 100"
                        fill="none"
                        stroke="#ffffff05"
                        strokeWidth="12"
                        strokeLinecap="round"
                      />

                      {/* Empty state glow track */}
                      <path
                        d="M 15 100 A 85 85 0 0 1 185 100"
                        fill="none"
                        stroke="#00e5ff"
                        strokeOpacity="0.05"
                        strokeWidth="12"
                        strokeLinecap="round"
                      />

                      {/* Animated Foreground Track */}
                      <motion.path
                        d="M 15 100 A 85 85 0 0 1 185 100"
                        fill="none"
                        stroke="url(#gaugeGradient)"
                        strokeWidth="12"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: cancerProb || 0 }}
                        transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
                        filter="url(#gaugeGlow)"
                      />
                    </svg>

                    {/* Inner Content HUD */}
                    <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center justify-center">
                      <motion.div
                        className="flex items-baseline gap-1"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                      >
                        <span
                          className="text-6xl font-black tracking-tighter"
                          style={{
                            color: cancerProb > 0.6 ? '#ef4444' : cancerProb > 0.3 ? '#eab308' : '#22c55e',
                            textShadow: `0 0 25px ${cancerProb > 0.6 ? '#ef4444' : cancerProb > 0.3 ? '#eab308' : '#22c55e'}80`
                          }}
                        >
                          {(cancerProb * 100).toFixed(1)}
                        </span>
                        <span className="text-xl font-bold text-gray-400">%</span>
                      </motion.div>
                      <div className="mt-2 text-xs font-mono uppercase tracking-[0.3em] text-[#00e5ff] opacity-80 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse"></span>
                        Status Active
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RISK */}
              <div className="bg-white/5 p-6 sm:p-10 rounded-3xl text-center">
                <h2
                  className={`text-2xl sm:text-3xl font-black ${cancerProb > 0.5 ? "text-red-500" : "text-green-400"
                    }`}
                >
                  {cancerProb > 0.5 ? "⚠ HIGH RISK" : "✅ LOW RISK"}
                </h2>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}

export default Detector;