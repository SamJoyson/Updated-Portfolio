"use client";

import { useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { synthAudio } from "@/utils/synthAudio";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactTerminal({ position }: { position: [number, number, number] }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "transmitting" | "success">("idle");
  const [progress, setProgress] = useState(0);
  
  const terminalRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (terminalRef.current) {
      // Bob terminal up and down gently
      terminalRef.current.position.y = position[1] + Math.sin(t * 1.8) * 0.06;
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Play subtle keystroke synth
    if (Math.random() > 0.3) {
      synthAudio.playKey();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("transmitting");
    synthAudio.playScan();
    setProgress(0);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);
      if (Math.random() > 0.4) {
        synthAudio.playKey();
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        setStatus("success");
        synthAudio.playAccessGranted();
        // Reset form
        setFormData({ name: "", email: "", message: "" });
      }
    }, 100);
  };

  return (
    <group position={position} ref={terminalRef}>
      {/* 3D Console Console Desk Base */}
      <mesh rotation={[0.4, 0, 0]} position={[0, -0.65, 0.4]}>
        <boxGeometry args={[4.2, 0.1, 2.5]} />
        <meshStandardMaterial color="#121225" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Console glowing outline */}
      <mesh rotation={[0.4, 0, 0]} position={[0, -0.58, 0.4]}>
        <boxGeometry args={[4.22, 0.05, 2.52]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Floating Interactive Panel */}
      <Html
        position={[0, 0.4, 0]}
        transform
        rotation={[0.1, 0, 0]}
        distanceFactor={6}
        className="pointer-events-auto select-none"
      >
        <div className="w-[480px] p-6 border border-cyber-cyan/30 rounded-lg cyber-hud text-white font-mono text-xs space-y-5 flex flex-col md:flex-row gap-6 relative">
          {/* Neon laser bar during transmission */}
          {status === "transmitting" && <div className="scan-laser" />}

          {/* Left Panel: Contact Telemetry */}
          <div className="flex-1 space-y-4 pr-0 md:pr-4 md:border-r border-white/10">
            <div>
              <h3 className="font-orbitron font-bold text-cyber-cyan text-sm uppercase tracking-widest">
                System Comms
              </h3>
              <span className="text-[9px] text-gray-500 uppercase tracking-wider font-semibold">
                Direct Node Channels
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href="mailto:samjoyson06@gmail.com"
                className="flex items-center gap-3 text-gray-300 hover:text-cyber-cyan transition-colors"
                onClick={() => synthAudio.playClick()}
              >
                <div className="p-2 border border-cyber-cyan/25 rounded bg-cyber-cyan/5">
                  <Mail className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div>
                  <div className="text-[8px] text-gray-500 uppercase">Secure Email</div>
                  <div className="text-[10px]">samjoyson06@gmail.com</div>
                </div>
              </a>

              <a
                href="tel:+917338884607"
                className="flex items-center gap-3 text-gray-300 hover:text-cyber-cyan transition-colors"
                onClick={() => synthAudio.playClick()}
              >
                <div className="p-2 border border-cyber-cyan/25 rounded bg-cyber-cyan/5">
                  <Phone className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div>
                  <div className="text-[8px] text-gray-500 uppercase">Comm line</div>
                  <div className="text-[10px]">+91 7338884607</div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 border border-cyber-cyan/25 rounded bg-cyber-cyan/5">
                  <MapPin className="w-4 h-4 text-cyber-cyan" />
                </div>
                <div>
                  <div className="text-[8px] text-gray-500 uppercase">Location</div>
                  <div className="text-[10px]">Chennai, India</div>
                </div>
              </div>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-cyber-purple transition-colors"
                onClick={() => synthAudio.playClick()}
              >
                <div className="p-2 border border-cyber-purple/25 rounded bg-cyber-purple/5">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-cyber-purple fill-current">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[8px] text-gray-500 uppercase">LinkedIn Node</div>
                  <div className="text-[10px] text-cyber-purple underline">Establish Link</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Panel: Transmit form */}
          <div className="flex-1.2 flex flex-col justify-between">
            {status === "idle" && (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 uppercase tracking-widest">Operator Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-[#030308]/60 border border-white/10 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyber-cyan transition-colors text-white"
                    placeholder="Enter name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 uppercase tracking-widest">Network Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-[#030308]/60 border border-white/10 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyber-cyan transition-colors text-white"
                    placeholder="operator@domain.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 uppercase tracking-widest">Encrypted message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={2}
                    className="w-full bg-[#030308]/60 border border-white/10 rounded px-2.5 py-1.5 focus:outline-none focus:border-cyber-cyan transition-colors resize-none text-white"
                    placeholder="Type payload..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 py-2 border border-cyber-cyan bg-cyber-cyan/5 text-cyber-cyan hover:bg-cyber-cyan hover:text-black font-orbitron uppercase text-[10px] tracking-widest rounded transition-all cursor-pointer glow-cyan"
                >
                  Transmit Signal <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            {status === "transmitting" && (
              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4 py-4">
                <div className="text-cyber-cyan font-orbitron uppercase tracking-widest text-[11px] animate-pulse">
                  TRANSMITTING PACKETS...
                </div>
                <div className="text-2xl font-bold text-cyber-cyan">{progress}%</div>
                <div className="w-full bg-cyber-cyan/15 h-2 rounded overflow-hidden">
                  <div className="bg-cyber-cyan h-full transition-all duration-75" style={{ width: `${progress}%` }} />
                </div>
                <span className="text-[9px] text-gray-500">Encrypting protocol layers...</span>
              </div>
            )}

            {status === "success" && (
              <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4 py-4">
                <CheckCircle2 className="w-12 h-12 text-cyber-green animate-bounce" />
                <div>
                  <h4 className="text-cyber-green font-orbitron font-bold text-[11px] uppercase tracking-widest">
                    Signal Transmitted
                  </h4>
                  <p className="text-[9px] text-gray-400 mt-1 max-w-[200px]">
                    Packets parsed, compressed, and logged to Sam Joyson's local mail buffer.
                  </p>
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-3 py-1 border border-white/10 rounded text-[9px] hover:border-cyber-cyan transition-all text-gray-400 hover:text-cyber-cyan cursor-pointer"
                >
                  Transmit New Signal
                </button>
              </div>
            )}
          </div>
        </div>
      </Html>
    </group>
  );
}
