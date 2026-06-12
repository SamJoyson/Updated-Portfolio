"use client";

import { useState, useEffect, useRef } from "react";
import { synthAudio } from "@/utils/synthAudio";
import BootTerminal from "@/components/BootTerminal";
import NeuralCanvas from "@/components/NeuralCanvas";
import TerminalPanel from "@/components/TerminalPanel";
import MatrixRain from "@/components/MatrixRain";
import { Terminal, Volume2, VolumeX, ShieldAlert, ChevronDown, ArrowRight } from "lucide-react";

const SECTIONS = [
  { title: "Central AI Core", subtitle: "Grid Host Hero", desc: "Sam Joyson S - Computer Science & Engineering Undergraduate. Core AI, robotics, and full stack explorer." },
  { title: "Identity Scanner", subtitle: "Biometric About Me", desc: "Verifying credentials... Student status confirmed. Expert in problem solving, C, Java, Python, and C++ frameworks." },
  { title: "Skill Matrix Chamber", subtitle: "Node Constellation", desc: "Decrypted developer skill tree orbiting the grid core. Hover nodes to scan specific technical modules." },
  { title: "Secure Project Vault", subtitle: "Repository Segments", desc: "Click physical vault modules to unlock project dossiers. Includes LLM Chatbots, cave-crawling algorithms, and cursor-tracking droid sensors." },
  { title: "Achievement Archive", subtitle: "Trophy Cabinet Beacons", desc: "Showcasing verified awards and learning pathways. Select capsules to play recorded memory files." },
  { title: "Certification Database", subtitle: "Refractive Data Crystals", desc: "Expand floating crystals to view official credential registrations including NPTEL and Full Stack seals." },
  { title: "Education Sector", subtitle: "Conveyor Memory Railway", desc: "Glowing railway track logs displaying educational history from Dominic Savio School to KCG College of Technology." },
  { title: "Direct Contact Terminal", subtitle: "Secure Packet Uplink", desc: "Transmit direct radio signals and secure payloads to samjoyson06@gmail.com. Verification nodes active." }
];

export default function Home() {
  const [booted, setBooted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [matrixColor, setMatrixColor] = useState("#00f0ff");
  
  // Secret alert state
  const [secretAlert, setSecretAlert] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Scroll handler
  useEffect(() => {
    if (!booted) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      
      const totalScrollable = docHeight - winHeight;
      if (totalScrollable <= 0) return;

      const progress = scrollY / totalScrollable;
      setScrollProgress(progress);

      // Determine active section index (0 to 7)
      const currentIdx = Math.min(
        Math.floor((scrollY + winHeight / 2) / winHeight),
        SECTIONS.length - 1
      );
      setActiveSection(currentIdx);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, [booted]);

  // Handle backtick keyboard trigger to toggle terminal console
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        synthAudio.playClick();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleBootComplete = () => {
    setBooted(true);
    // Start ambient soundtrack hum
    synthAudio.toggleAmbientLoop(true);
  };

  const toggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    synthAudio.setMuted(newMute);
  };

  const handleScrollToSection = (idx: number) => {
    window.scrollTo({
      top: idx * window.innerHeight,
      behavior: "smooth"
    });
    synthAudio.playClick();
  };

  const triggerSecretAlert = () => {
    setSecretAlert(true);
    setTerminalOpen(false);
    synthAudio.speak("Warning. Classified data leak detected.");
    
    // Play sound alarms
    let alertTicks = 0;
    const alertInterval = setInterval(() => {
      synthAudio.playGlitch();
      alertTicks++;
      if (alertTicks >= 12) {
        clearInterval(alertInterval);
        setSecretAlert(false);
      }
    }, 400);
  };

  return (
    <main className="relative min-h-screen">
      {/* 1. Cinematic Boot-Up Terminal */}
      {!booted && <BootTerminal onComplete={handleBootComplete} />}

      {/* 2. Interactive Matrix Rain Background */}
      {booted && <MatrixRain opacity={0.12} color={matrixColor} />}

      {/* 3. 3D WebGL Canvas */}
      {booted && <NeuralCanvas scrollProgress={scrollProgress} />}

      {/* 4. Scroll Spacers (Allows natural scrolling mapping to 3D scenes) */}
      {booted && (
        <div className="relative z-20 pointer-events-none">
          {SECTIONS.map((_, idx) => (
            <div key={idx} className="h-screen w-full flex items-center justify-between px-6 md:px-12 pointer-events-none" />
          ))}
        </div>
      )}

      {/* 5. HUD Overlay HUD System */}
      {booted && (
        <div className="fixed inset-0 z-30 pointer-events-none flex flex-col justify-between p-6">
          {/* TOP HEADER MENU */}
          <header className="w-full flex items-center justify-between pointer-events-auto">
            {/* Logo node */}
            <div className="flex items-center gap-3 cyber-hud px-4 py-2 rounded-md border-cyber-cyan/30 text-white font-mono">
              <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-pulse glow-cyan" />
              <div>
                <h1 className="font-orbitron font-bold tracking-widest text-xs">SAM.JOYSON.GRID</h1>
                <span className="text-[8px] text-cyber-cyan/70 uppercase">Decryption Core Active</span>
              </div>
            </div>

            {/* Navigation timeline indicators */}
            <nav className="hidden lg:flex items-center gap-2 cyber-hud px-4 py-2.5 rounded-md border-cyber-cyan/25">
              {SECTIONS.map((sec, idx) => (
                <button
                  key={idx}
                  onClick={() => handleScrollToSection(idx)}
                  className={`px-3 py-1 font-mono text-[9px] uppercase tracking-wider transition-all rounded cursor-pointer ${
                    activeSection === idx
                      ? "text-black bg-cyber-cyan font-semibold shadow-[0_0_8px_#00f0ff]"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {sec.title.split(" ")[0]}
                </button>
              ))}
            </nav>

            {/* Mute and Console triggers */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleMute}
                className="p-2.5 border border-cyber-cyan/30 rounded cyber-hud text-cyber-cyan hover:border-cyber-cyan hover:bg-cyber-cyan/15 transition-all cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 glow-cyan" />}
              </button>
              
              <button
                onClick={() => { setTerminalOpen((prev) => !prev); synthAudio.playClick(); }}
                className="p-2.5 border border-cyber-cyan/30 rounded cyber-hud text-cyber-cyan hover:border-cyber-cyan hover:bg-cyber-cyan/15 transition-all cursor-pointer flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
              >
                <Terminal className="w-4 h-4 glow-cyan" />
                <span className="hidden sm:inline">Shell</span>
              </button>
            </div>
          </header>

          {/* MIDDLE: SCANNER DESCRIPTION OVERLAYS */}
          <div className="w-full flex justify-between items-end gap-12">
            {/* Active Section Info Box (Bottom-Left) */}
            <div className="max-w-xs md:max-w-md pointer-events-auto cyber-hud p-5 rounded-lg border-cyber-cyan/20 space-y-2 relative transition-all duration-500 transform translate-y-0 opacity-100">
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-cyber-cyan" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-cyber-cyan" />
              
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono text-cyber-cyan font-semibold uppercase tracking-widest bg-cyber-cyan/10 px-1.5 py-0.5 rounded">
                  Room: {activeSection}
                </span>
                <span className="text-[8px] font-mono text-gray-500 uppercase">
                  {SECTIONS[activeSection].subtitle}
                </span>
              </div>
              
              <h2 className="font-orbitron font-extrabold text-white text-base md:text-lg tracking-wider uppercase">
                {SECTIONS[activeSection].title}
              </h2>
              
              <p className="font-mono text-[10px] text-gray-400 leading-relaxed">
                {SECTIONS[activeSection].desc}
              </p>

              {activeSection < SECTIONS.length - 1 && (
                <div className="flex items-center gap-1.5 text-[8px] font-mono text-cyber-purple/80 uppercase animate-pulse pt-1">
                  <span>Scroll or navigate forward</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            {/* Scroll Indicator (Bottom-Right) */}
            <div className="hidden sm:flex flex-col items-center gap-2 font-mono text-[9px] text-cyber-cyan/80 uppercase tracking-widest">
              <span>Scroll Telemetry</span>
              <div className="w-1.5 h-12 bg-cyber-cyan/10 border border-cyber-cyan/25 rounded-full relative overflow-hidden flex items-start justify-center">
                <div
                  className="w-1 bg-cyber-cyan rounded-full transition-all duration-200 glow-cyan"
                  style={{ height: `${scrollProgress * 100}%`, width: "100%" }}
                />
              </div>
              <span>{Math.floor(scrollProgress * 100)}%</span>
            </div>
          </div>
        </div>
      )}

      {/* 6. Active Interactive Hacker Shell Console */}
      {booted && (
        <TerminalPanel
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onTriggerSecret={triggerSecretAlert}
          onTriggerMatrix={(col) => setMatrixColor(col)}
          onScrollToSection={handleScrollToSection}
        />
      )}

      {/* 7. Secret Breach Glitch Overlay */}
      {secretAlert && (
        <div className="fixed inset-0 z-50 bg-[#ff0055]/15 backdrop-blur-md flex flex-col items-center justify-center font-mono pointer-events-none select-none animate-pulse">
          <div className="cyber-hud border-cyber-magenta p-8 text-center space-y-4 max-w-sm pointer-events-auto">
            <div className="relative inline-block p-4 border border-cyber-magenta rounded-full bg-cyber-magenta/5 animate-ping">
              <ShieldAlert className="w-12 h-12 text-cyber-magenta" />
            </div>
            
            <div className="space-y-2">
              <h2 className="font-orbitron font-extrabold text-cyber-magenta text-lg tracking-widest uppercase glitch-text" data-text="GRID BREACH ALERT">
                Grid Breach Alert
              </h2>
              <p className="text-[10px] text-white">
                CLASSIFIED CORRUPTION OVERRIDE BYPASS DETECTED. PURGING SESSION BUFFER MEMORY PACKETS.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
