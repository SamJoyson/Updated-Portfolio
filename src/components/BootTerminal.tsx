"use client";

import { useState, useEffect, useRef } from "react";
import { synthAudio } from "@/utils/synthAudio";
import { Terminal, Shield, Cpu, RefreshCw, Volume2, VolumeX } from "lucide-react";

interface BootTerminalProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  { text: "SYSTEM: INITIALIZING NEURAL NODE SHIELD PROTOCOLS...", type: "system", delay: 150 },
  { text: "NET: CONNECTING TO SAM.JOYSON.CORE NODE GRID...", type: "system", delay: 250 },
  { text: "NET: ESTABLISHED WAN LINK [IP: 192.168.88.24]", type: "success", delay: 100 },
  { text: "SEC: INJECTING QUANTUM FIREWALL DECRYPTION KEY...", type: "warning", delay: 350 },
  { text: "SEC: BYPASSING GATEWAY STACK SECURITY LAYERS...", type: "warning", delay: 200 },
  { text: "CORE: DECRYPTING SAM PROTOCOL DATA PACKETS...", type: "system", delay: 300 },
  { text: "DATA: IDENTITY FILE ENCRYPTED WITH NEO-SHA-512. DECRYPTING...", type: "system", delay: 400 },
  { text: "SUCCESS: DECRYPTION STATUS: 100% SECURE.", type: "success", delay: 150 },
  { text: "IDENTITY CONFIRMED: SAM JOYSON S (CSE UNDERGRADUATE)", type: "success", delay: 200 },
  { text: "RENDER: INITIALIZING THREE.JS WEBGL RENDER CANVAS...", type: "system", delay: 300 },
  { text: "RENDER: ASSEMBLING 3D COGNITIVE COMMAND CENTER...", type: "system", delay: 250 },
  { text: "SYSTEM: ACCESS GRANTED. Welcome, Sam Joyson S.", type: "success", delay: 500 },
];

export default function BootTerminal({ onComplete }: BootTerminalProps) {
  const [phase, setPhase] = useState<"auth" | "scanning" | "booting" | "complete">("auth");
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const charIndexRef = useRef(0);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Toggle mute
  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    synthAudio.setMuted(newMuted);
  };

  // Start Biometric Scan
  const startBiometricScan = () => {
    // Unlock Web Audio Context
    synthAudio.setMuted(isMuted);
    setPhase("scanning");
    synthAudio.playScan();

    let scanProgress = 0;
    scanIntervalRef.current = setInterval(() => {
      scanProgress += 2.5;
      setProgress(Math.min(scanProgress, 100));
      if (Math.random() > 0.4) {
        synthAudio.playKey();
      }

      if (scanProgress >= 100) {
        if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
        synthAudio.playAccessGranted();
        setTimeout(() => {
          setPhase("booting");
          setProgress(0);
        }, 600);
      }
    }, 60);
  };

  // Skip boot altogether
  const handleSkip = () => {
    if (scanIntervalRef.current) clearInterval(scanIntervalRef.current);
    synthAudio.setMuted(isMuted);
    synthAudio.playAccessGranted();
    synthAudio.speak("Access Granted.");
    onComplete();
  };

  // Typewriter effect for terminal logs
  useEffect(() => {
    if (phase !== "booting") return;

    if (currentLogIndex >= BOOT_LOGS.length) {
      // Complete Booting
      setTimeout(() => {
        setPhase("complete");
        synthAudio.speak("Welcome. Access Granted.");
        setTimeout(() => {
          onComplete();
        }, 1200);
      }, 1000);
      return;
    }

    const currentLog = BOOT_LOGS[currentLogIndex];
    setDisplayedText("");
    charIndexRef.current = 0;

    const typeChar = () => {
      if (charIndexRef.current < currentLog.text.length) {
        const nextChar = currentLog.text[charIndexRef.current];
        setDisplayedText((prev) => prev + nextChar);
        charIndexRef.current++;
        
        // Sound effects
        if (Math.random() > 0.2) {
          synthAudio.playKey();
        }

        setTimeout(typeChar, 10 + Math.random() * 25);
      } else {
        // Line complete
        if (currentLog.type === "success") {
          synthAudio.playClick();
        } else if (currentLog.type === "warning") {
          synthAudio.playGlitch();
        } else {
          synthAudio.playClick();
        }

        // Add line to terminal logs
        setLogs((prev) => [...prev, `${currentLog.type === "success" ? "[✓] " : currentLog.type === "warning" ? "[!] " : "[>] "} ${currentLog.text}`]);
        setCurrentLogIndex((prev) => prev + 1);
        setProgress(Math.floor(((currentLogIndex + 1) / BOOT_LOGS.length) * 100));
      }
    };

    const delayTimer = setTimeout(typeChar, currentLog.delay);
    return () => clearTimeout(delayTimer);
  }, [phase, currentLogIndex]);

  // Scroll to bottom of terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs, displayedText]);

  return (
    <div className="fixed inset-0 z-50 bg-[#030308] flex items-center justify-center font-mono overflow-hidden select-none">
      {/* Scanlines overlays */}
      <div className="scanlines" />

      {/* Top Controls */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-4">
        <button
          onClick={toggleMute}
          className="p-3 border border-cyber-cyan/30 rounded-md cyber-hud text-cyber-cyan hover:border-cyber-cyan hover:bg-cyber-cyan/10 transition-all flex items-center justify-center cursor-pointer"
          aria-label="Toggle sound"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 glow-cyan" />}
        </button>
        <button
          onClick={handleSkip}
          className="px-4 py-2 border border-cyber-cyan/30 rounded-md cyber-hud text-cyber-cyan hover:border-cyber-cyan hover:bg-cyber-cyan/15 text-sm transition-all cursor-pointer font-orbitron uppercase tracking-wider"
        >
          Bypass System
        </button>
      </div>

      {/* Main Container */}
      <div className="w-[90%] max-w-2xl min-h-[400px] border border-cyber-cyan/20 rounded-lg cyber-hud p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
        {/* Glow corner decorations */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-cyber-cyan" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyber-cyan" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-cyber-cyan" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-cyber-cyan" />

        {phase === "auth" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-8">
            <div className="relative p-6 border border-cyber-cyan/30 rounded-full bg-cyber-cyan/5 animate-pulse glow-cyan">
              <Shield className="w-16 h-16 text-cyber-cyan" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-xl md:text-2xl font-bold font-orbitron tracking-widest text-cyber-cyan uppercase glitch-text" data-text="CLASYFIED NODE PORTAL">
                Classified Core Access
              </h1>
              <p className="text-sm text-gray-400 max-w-sm">
                Establishing handshake connection to Sam Joyson's Digital Core Center. Biometric scanning required.
              </p>
            </div>

            <button
              onClick={startBiometricScan}
              className="mt-4 px-6 py-3 border border-cyber-cyan bg-cyber-cyan/10 rounded-md text-cyber-cyan hover:bg-cyber-cyan hover:text-black font-orbitron font-semibold uppercase tracking-widest transition-all cursor-pointer glow-cyan"
            >
              Scan Biometric Grid
            </button>
          </div>
        )}

        {phase === "scanning" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-8 relative">
            <div className="relative w-44 h-44 border border-cyber-cyan/40 rounded-lg overflow-hidden flex items-center justify-center bg-cyber-cyan/5">
              <div className="scan-laser" />
              <Cpu className="w-20 h-20 text-cyber-cyan/60 animate-pulse" />
              
              {/* Dynamic Grid Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px]" />
            </div>

            <div className="space-y-2 w-full max-w-xs">
              <div className="flex justify-between text-xs text-cyber-cyan font-semibold mb-1">
                <span className="uppercase tracking-widest">Scanning Grid...</span>
                <span>{Math.floor(progress)}%</span>
              </div>
              <div className="w-full bg-cyber-cyan/10 h-2 rounded overflow-hidden border border-cyber-cyan/20">
                <div
                  className="bg-cyber-cyan h-full transition-all duration-75 glow-cyan"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 animate-pulse mt-2">
                Scanning biometric coordinates. Keep device connected.
              </p>
            </div>
          </div>
        )}

        {phase === "booting" && (
          <div className="flex-1 flex flex-col justify-between gap-6">
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-cyber-cyan/10 pb-3">
              <div className="flex items-center gap-2 text-xs text-cyber-cyan">
                <Terminal className="w-4 h-4" />
                <span className="font-orbitron uppercase tracking-widest text-[10px]">SAM_PROTO_SHELL v4.0.2</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyber-magenta animate-ping" />
                <span className="text-[10px] text-cyber-magenta uppercase tracking-wider">Secure Grid Link</span>
              </div>
            </div>

            {/* Terminal Outputs */}
            <div className="flex-1 h-60 overflow-y-auto pr-2 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-cyber-cyan">
              {logs.map((log, index) => {
                let colorClass = "text-gray-400";
                if (log.startsWith("[✓]")) colorClass = "text-cyber-green";
                if (log.startsWith("[!]")) colorClass = "text-cyber-magenta font-semibold";
                return (
                  <div key={index} className={`text-xs md:text-sm tracking-wide ${colorClass}`}>
                    {log}
                  </div>
                );
              })}
              <div className="text-xs md:text-sm text-cyber-cyan tracking-wide flex items-center">
                <span className="mr-1">&gt;</span>
                {displayedText}
                <span className="w-1.5 h-4 bg-cyber-cyan animate-pulse ml-0.5" />
              </div>
              <div ref={terminalEndRef} />
            </div>

            {/* Progress loading bar */}
            <div className="border-t border-cyber-cyan/10 pt-4 space-y-1">
              <div className="flex justify-between text-[10px] text-cyber-cyan uppercase tracking-widest">
                <span>Core Decompression</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-cyber-cyan/10 h-1.5 rounded-full overflow-hidden border border-cyber-cyan/10">
                <div
                  className="bg-cyber-cyan h-full transition-all duration-300 glow-cyan"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {phase === "complete" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 py-8">
            <div className="relative p-6 border border-cyber-green/30 rounded-full bg-cyber-green/5 animate-ping">
              <RefreshCw className="w-16 h-16 text-cyber-green" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-xl md:text-2xl font-bold font-orbitron tracking-widest text-cyber-green uppercase glitch-text" data-text="ACCESS GRANTED">
                Access Granted
              </h1>
              <p className="text-sm text-gray-400">
                Connection established. Loading virtual control desk...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
