import React from "react";
import { motion } from "framer-motion";
import { Activity, BookOpen, Microscope } from "lucide-react";
import Navbar from "../components/Navbar";

function Dashboard() {
  const theoryBlocks = [
    {
      title: "Stage I vs Stage IV",
      content:
        "Early-stage lung cancer remains localized and can be treated effectively with surgery or radiation, offering survival rates above 70%. In contrast, Stage IV cancer indicates metastasis to distant organs, requiring systemic therapies such as chemotherapy and immunotherapy.",
      icon: <Activity className="text-[#00ffd5]" />,
      image:
        "https://static.vecteezy.com/system/resources/previews/034/997/838/non_2x/stages-of-lung-cancer-lung-disease-medical-infographic-banner-illustration-vector.jpg",
    },
    {
      title: "NSCLC vs SCLC",
      content:
        "NSCLC grows slower and represents most cases, making it more treatable. SCLC is highly aggressive, spreading rapidly and requiring immediate intervention through chemotherapy and radiation.",
      icon: <Microscope className="text-[#00ffd5]" />,
      image:
        "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "AI Radiomics",
      content:
        "AI models detect microscopic patterns such as spiculation and ground-glass opacity that are often missed by human observation, enabling early and more accurate diagnosis.",
      icon: <BookOpen className="text-[#00ffd5]" />,
      image:
        "https://viso.ai/wp-content/uploads/2024/02/ASI-ANI-AGI-types-of-AI-1280x720.jpg",
    }
  ];

  return (
    <div className="min-h-screen bg-[#01040f] text-white font-sans tracking-tight">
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

      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* 🔥 HEADER (CLONED FROM HOME STYLE) */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-[1px] bg-[#00ffd5] opacity-50" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#00ffd5]">
              Clinical Overview
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4">
            DIAGNOSTIC{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ffd5] to-[#0088ff] drop-shadow-[0_0_20px_rgba(0,229,255,0.4)] pr-4">
              DASHBOARD
            </span>
          </h1>

          <p className="text-gray-500 font-medium max-w-xl text-lg">
            Centralized monitoring of AI predictions, oncology insights, and CT scan analysis.
          </p>
        </div>

        {/* 🔥 STATS (PREMIUM STYLE) */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { label: "Accuracy", value: "70%" },
            { label: "Alerts", value: "3" },
            { label: "Status", value: "Active" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-[#ffffff05] border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm"
            >
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                {stat.label}
              </p>
              <p className="text-3xl md:text-4xl font-black italic tracking-tighter">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 🔥 THEORY SECTION */}
        <div className="space-y-10">
          {theoryBlocks.map((block, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#ffffff03] border border-white/5 rounded-[40px] overflow-hidden group"
            >
              {/* IMAGE */}
              <img
                src={block.image}
                alt={block.title}
                className="w-full h-60 object-cover opacity-50 group-hover:opacity-70 transition"
              />

              {/* CONTENT */}
              <div className="p-6 sm:p-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 mb-5">
                  <div className="p-4 bg-white/5 rounded-2xl shrink-0">
                    {block.icon}
                  </div>

                  <h3 className="text-xl font-black italic tracking-tight uppercase">
                    {block.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-base leading-relaxed font-medium">
                  {block.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </main>
    </div>
  );
}

export default Dashboard;