import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Sparkles, Volume2, Loader2, Send, FileText, X } from "lucide-react";
import Navbar from "../components/Navbar";

/**
 * Gemini API Utility with Exponential Backoff
 */
const callGemini = async (userQuery, systemPrompt = "") => {
  const apiKey = process.env.REACT_APP_GEMINI_API_KEY || "";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] }
  };

  for (let i = 0; i < 5; i++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('Network response was not ok');
      const result = await response.json();
      let text = result.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";

      // Clean up raw markdown formatting artifacts like #, *, and & as requested
      text = text.replace(/[#*&]/g, '');

      return text;
    } catch (error) {
      if (i === 4) throw error;
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
    }
  }
};

/**
 * Gemini TTS Utility
 */
const callGeminiTTS = async (text) => {
  const apiKey = process.env.REACT_APP_GEMINI_API_KEY || "";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: `Say clearly: ${text}` }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    const pcmData = result.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!pcmData) return null;

    // Convert Base64 PCM to Audio Object (WAV)
    const binaryString = window.atob(pcmData);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);

    // Create WAV header (Simplified for demo)
    const wavHeader = new Uint8Array(44);
    const view = new DataView(wavHeader.buffer);
    view.setUint32(0, 0x52494646, false); // "RIFF"
    view.setUint32(4, 36 + len, true);
    view.setUint32(8, 0x57415645, false); // "WAVE"
    view.setUint32(12, 0x666d7420, false); // "fmt "
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, 24000, true); // Sample Rate
    view.setUint32(28, 48000, true); // Byte Rate
    view.setUint16(32, 2, true); // Block Align
    view.setUint16(34, 16, true); // Bits per sample
    view.setUint32(36, 0x64617461, false); // "data"
    view.setUint32(40, len, true);

    const blob = new Blob([wavHeader, bytes], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
  } catch (err) {
    console.error("TTS Error:", err);
    return null;
  }
};

const HomeContent = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Feature State: AI Report Decoder
  const [reportInput, setReportInput] = useState("Scan shows 8mm spiculated nodule in the apical segment of the right upper lobe.");
  const [reportOutput, setReportOutput] = useState("");
  const [isDecoding, setIsDecoding] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Feature State: AI Consultant Chat
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', text: 'Respire AI Clinical Consultant online. How can I assist you with your diagnostic data today?' }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const handleDecodeReport = async () => {
    if (!reportInput) return;
    setIsDecoding(true);
    try {
      const response = await callGemini(
        `Explain this medical finding in simple, empathetic terms for a patient: "${reportInput}"`,
        "You are an expert oncologist with 20 years experience. Your goal is to simplify complex scan findings without losing clinical urgency if needed."
      );
      setReportOutput(response);
    } catch (err) {
      setReportOutput("Unable to decode findings. Please check your connection.");
    } finally {
      setIsDecoding(false);
    }
  };

  const handleTTS = async () => {
    if (!reportOutput || isPlayingAudio) return;
    setIsPlayingAudio(true);
    const audioUrl = await callGeminiTTS(reportOutput);
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.onended = () => setIsPlayingAudio(false);
      audio.play();
    } else {
      setIsPlayingAudio(false);
    }
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const response = await callGemini(
        userMsg,
        "You are the Respire AI clinical support agent. Answer questions about lung health, imaging technology, and detection methods. Be professional and concise."
      );
      setChatMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'ai', text: "Error connecting to clinical database." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#01040f] text-white font-sans selection:bg-[#00ffd5] selection:text-black overflow-x-hidden">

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

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-visible">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00e5ff10] border border-[#00e5ff20] text-[#00e5ff] text-[10px] font-black tracking-[0.2em] uppercase mb-8 shadow-[0_0_20px_rgba(0,229,255,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e5ff]"></span>
              </span>
              AI Diagnosis Engine v4.2
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black leading-[0.95] tracking-tighter mb-8 italic">
              AI CLINICAL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00e5ff] to-[#0088ff] pr-4">INTELLIGENCE.</span>
            </h1>
            <p className="text-gray-400 text-base md:text-xl max-w-lg mb-12 leading-relaxed font-medium">
              Go beyond simple detection. Use ✨ Gemini-powered intelligence to decode scan findings and streamline patient communication.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link to="/detector" className="w-full sm:w-auto justify-center px-8 py-5 bg-[#00e5ff] text-black rounded-full font-black uppercase tracking-widest text-sm flex items-center gap-3 hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] transition-all">
                Launch System
              </Link>
              <button
                onClick={() => setIsChatOpen(true)}
                className="w-full sm:w-auto justify-center px-8 py-5 bg-white/5 border border-white/10 rounded-full font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#00e5ff]" /> ✨ Ask Medical AI
              </button>
            </div>
          </motion.div>

          {/* LUNG SVG ILLUSTRATION */}
          <div className="relative">
            <div className="relative z-10 w-full aspect-square max-w-xl mx-auto">
              <motion.svg viewBox="0 0 240 240" className="w-full h-full drop-shadow-[0_0_35px_rgba(0,229,255,0.4)]" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 6, repeat: Infinity }}>
                <g stroke="#00e5ff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
                  <path d="M120 20 L120 70" />
                  <path d="M120 70 Q120 90 90 110 M120 70 Q120 90 150 110" />
                  <path d="M90 110 Q70 125 60 145 M150 110 Q170 125 180 145" />
                </g>
                <path d="M110 75 C80 65 40 85 40 135 C40 185 80 205 110 205 C115 190 115 90 110 75 Z" fill="rgba(0, 229, 255, 0.05)" stroke="#00e5ff" strokeWidth="2" />
                <path d="M130 75 C160 65 200 85 200 135 C200 185 160 205 130 205 C125 190 125 90 130 75 Z" fill="rgba(0, 229, 255, 0.05)" stroke="#00e5ff" strokeWidth="2" />
                {[...Array(10)].map((_, i) => (
                  <circle key={i} cx={70 + Math.random() * 100} cy={100 + Math.random() * 80} r="1.5" fill="#00e5ff" className="animate-pulse" />
                ))}
                <motion.rect x="35" y="30" width="170" height="0.5" fill="#00e5ff" animate={{ y: [40, 180, 40] }} transition={{ duration: 4, repeat: Infinity }} />
              </motion.svg>
            </div>
          </div>
        </div>
      </section>

      {/* --- ✨ SMART REPORT DECODER --- */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#ffffff03] border border-white/5 rounded-[48px] p-8 md:p-12 backdrop-blur-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-3 mb-8">
              <div className="w-12 h-12 shrink-0 bg-[#00e5ff10] rounded-2xl flex items-center justify-center">
                <FileText className="text-[#00e5ff] w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight">✨ Smart Report Decoder</h3>
                <p className="text-gray-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">Powered by Gemini AI</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-2">Input Clinical Finding</label>
                <textarea
                  value={reportInput}
                  onChange={(e) => setReportInput(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl p-4 text-sm font-medium focus:border-[#00e5ff]/50 focus:ring-0 outline-none transition-all h-24"
                />
              </div>

              <button
                onClick={handleDecodeReport}
                disabled={isDecoding}
                className="w-full py-4 bg-[#00e5ff10] border border-[#00e5ff30] text-[#00e5ff] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#00e5ff20] transition-all flex items-center justify-center gap-3"
              >
                {isDecoding ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                ✨ Explain in Patient Terms
              </button>

              <AnimatePresence>
                {reportOutput && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-[#00e5ff05] border border-[#00e5ff15] rounded-3xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-widest text-[#00e5ff] font-bold">Simplified Findings</span>
                      <button
                        onClick={handleTTS}
                        disabled={isPlayingAudio}
                        className="p-2 bg-white/5 rounded-lg hover:bg-white/10 text-[#00e5ff]"
                      >
                        {isPlayingAudio ? <Loader2 className="animate-spin w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed font-medium">
                      {reportOutput}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* --- ✨ AI CONSULTANT FLOATING CHAT --- */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[400px] h-[85vh] sm:h-[550px] bg-[#01040f] border-t sm:border border-[#00e5ff30] sm:rounded-[32px] rounded-t-[32px] shadow-2xl z-[100] flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#00e5ff05]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#00e5ff] flex items-center justify-center">
                  <Activity className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase italic tracking-tighter">✨ Clinical AI</h4>
                  <p className="text-[10px] text-[#00e5ff] font-bold">ONLINE</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-medium ${msg.role === 'user' ? 'bg-white/10 border border-white/10 rounded-br-none' : 'bg-[#00e5ff10] border border-[#00e5ff20] rounded-bl-none text-[#00e5ff]'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#00e5ff10] p-4 rounded-2xl rounded-bl-none">
                    <Loader2 className="animate-spin w-4 h-4 text-[#00e5ff]" />
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleChatSubmit} className="p-4 border-t border-white/10 flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about lung health..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 text-xs focus:border-[#00e5ff]/50 outline-none transition-all"
              />
              <button className="w-10 h-10 bg-[#00e5ff] text-black rounded-xl flex items-center justify-center hover:scale-105 transition-transform">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkle Button */}
      {!isChatOpen && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-[#00e5ff] text-black rounded-full shadow-[0_0_40px_rgba(0,229,255,0.4)] flex items-center justify-center z-[90] animate-bounce"
        >
          <Sparkles className="w-8 h-8" />
        </motion.button>
      )}

      {/* FOOTER */}
      <footer className="py-20 px-6 border-t border-white/5 text-center">
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-600">
          © 2026 Respire.AI Labs. Powered by Gemini Diagnostic LLMs.
        </p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #00e5ff20; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default HomeContent;