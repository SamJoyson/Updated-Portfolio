"use client";

import { useState, useEffect, useRef } from "react";
import { synthAudio } from "@/utils/synthAudio";
import { Terminal as TermIcon, Send, X } from "lucide-react";

interface TerminalPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerSecret: () => void;
  onTriggerMatrix: (color: string) => void;
  onScrollToSection: (sectionIdx: number) => void;
}

interface LogLine {
  text: string;
  type: "input" | "system" | "success" | "warning" | "error";
}

export default function TerminalPanel({
  isOpen,
  onClose,
  onTriggerSecret,
  onTriggerMatrix,
  onScrollToSection,
}: TerminalPanelProps) {
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<LogLine[]>([
    { text: "NEURAL NETWORK SHELL CONSOLE CONNECTED.", type: "success" },
    { text: "TYPE 'help' FOR ACCESS COMMAND CODES.", type: "system" },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const command = inputValue.trim().toLowerCase();
    if (!command) return;

    // Add typed command to log
    const updatedHistory: LogLine[] = [...history, { text: `sam_shell> ${inputValue}`, type: "input" }];
    
    // Parse commands
    switch (command) {
      case "help":
        synthAudio.playClick();
        updatedHistory.push(
          { text: "--- AVAILABLE CODES ---", type: "system" },
          { text: "  whoami   - Displays Operator identity information.", type: "system" },
          { text: "  scan     - Run biometric grid and port connection sweep.", type: "system" },
          { text: "  projects - Access vaults and query repository logs.", type: "system" },
          { text: "  matrix   - Toggle network grid overlay colors (cyan/green/purple).", type: "system" },
          { text: "  goto <0-7> - Navigate camera to specific stations (e.g. goto 3).", type: "system" },
          { text: "  secret   - Attempt bypassing classified data gate.", type: "warning" },
          { text: "  clear    - Purges current terminal print logs.", type: "system" },
          { text: "  close    - Exit shell command console.", type: "system" }
        );
        break;

      case "whoami":
        synthAudio.playClick();
        updatedHistory.push(
          { text: "OPERATOR: SAM JOYSON S", type: "success" },
          { text: "ROLE: CSE UNDERGRADUATE / SOFTWARE BUILDER", type: "system" },
          { text: "STATUS: COMPILER STACKS ONLINE.", type: "system" },
          { text: "INTENT: BUILDING IMPACTFUL COGNITIVE SYSTEMS.", type: "system" }
        );
        break;

      case "scan":
        synthAudio.playScan();
        updatedHistory.push(
          { text: "LAUNCHING DIAGNOSTIC SWEEP...", type: "warning" },
          { text: "SCANNING PORTS... [22, 80, 443, 3000, 9284] OPEN.", type: "success" },
          { text: "CORE TEMPERATURE: NOMINAL. SHIELD STABLE.", type: "success" }
        );
        break;

      case "projects":
        synthAudio.playClick();
        updatedHistory.push(
          { text: "CONNECTING TO PROJECT VAULT SECTORS...", type: "system" },
          { text: "  [1] AI CHATBOT ENGINE - Cognitive LLM chatbot", type: "success" },
          { text: "  [2] WUMPUS HUNTER GAME - State search grid game", type: "success" },
          { text: "  [3] PORTFOLIO WEBSITE - Holographic WebGL canvas", type: "success" },
          { text: "  [4] HUMAN FOLLOWING ROBOT - Obstacle tracking hardware", type: "success" }
        );
        break;

      case "matrix":
        synthAudio.playClick();
        // Cycle colors
        const colors = ["#00f0ff", "#39ff14", "#bd00ff"];
        const randColor = colors[Math.floor(Math.random() * colors.length)];
        onTriggerMatrix(randColor);
        updatedHistory.push({ text: `OVERRIDING GRID TELEMETRY COLOR INTERFACE TO ${randColor}`, type: "success" });
        break;

      case "secret":
        synthAudio.playGlitch();
        onTriggerSecret();
        updatedHistory.push({ text: "CRITICAL ALERT: CLASSIFIED LEVEL ACCESS BYPASSING...", type: "error" });
        break;

      case "clear":
        synthAudio.playClick();
        setHistory([]);
        setInputValue("");
        return;

      case "close":
      case "exit":
        synthAudio.playClick();
        onClose();
        return;

      default:
        // Handle goto command
        if (command.startsWith("goto ")) {
          const sectionNum = parseInt(command.replace("goto ", "").trim());
          if (!isNaN(sectionNum) && sectionNum >= 0 && sectionNum <= 7) {
            synthAudio.playAccessGranted();
            onScrollToSection(sectionNum);
            updatedHistory.push({ text: `NAVIGATING NEURAL CAMERA TO GRID STATION: ${sectionNum}`, type: "success" });
          } else {
            synthAudio.playGlitch();
            updatedHistory.push({ text: "ERROR: GOTO RANGE MUST BE 0 TO 7.", type: "error" });
          }
        } else {
          // Unknown command
          synthAudio.playGlitch();
          updatedHistory.push({ text: `ERROR: CODE '${inputValue}' UNRECOGNIZED. TYPE 'help' FOR DECRYPTION.`, type: "error" });
        }
        break;
    }

    setHistory(updatedHistory);
    setInputValue("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (Math.random() > 0.3) {
      synthAudio.playKey();
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 w-[90%] max-w-md h-64 border border-cyber-cyan/30 rounded-lg cyber-hud p-4 flex flex-col justify-between font-mono text-[11px] shadow-[0_4px_30px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Glitch Line top decoration */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-cyber-cyan" />
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-2">
        <div className="flex items-center gap-1.5 text-cyber-cyan font-orbitron uppercase tracking-widest font-semibold text-[9px]">
          <TermIcon className="w-3.5 h-3.5 text-cyber-cyan" />
          <span>Core Terminal Shell</span>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-cyber-magenta transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Terminal History output */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1.5 scrollbar-thin scrollbar-thumb-cyber-cyan/30"
      >
        {history.map((line, idx) => {
          let color = "text-gray-300";
          if (line.type === "input") color = "text-cyber-cyan";
          if (line.type === "success") color = "text-cyber-green";
          if (line.type === "warning") color = "text-cyber-purple";
          if (line.type === "error") color = "text-cyber-magenta font-semibold animate-pulse";
          return (
            <div key={idx} className={`leading-relaxed tracking-wide ${color}`}>
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Terminal form input prompt */}
      <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 border-t border-white/10 pt-2 mt-2">
        <span className="text-cyber-cyan font-bold">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          className="flex-1 bg-transparent text-white focus:outline-none placeholder-gray-600 text-xs"
          placeholder="input security code..."
          maxLength={40}
        />
        <button
          type="submit"
          className="text-cyber-cyan hover:text-white transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
