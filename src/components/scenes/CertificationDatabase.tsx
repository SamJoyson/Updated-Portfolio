"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { synthAudio } from "@/utils/synthAudio";
import { Award, ShieldCheck, Database, Calendar, X } from "lucide-react";

interface CertificateData {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  color: string;
}

const CERTIFICATES: CertificateData[] = [
  {
    id: 1,
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL (National Programme on Technology Enhanced Learning)",
    date: "2024",
    credentialId: "NPTEL-PYTHON-88493028",
    skills: ["Python", "Algorithm Thinking", "Data Manipulation", "Logic Automation"],
    color: "#bd00ff" // purple
  },
  {
    id: 2,
    title: "Computer Networks & Internet Protocols",
    issuer: "NPTEL (National Programme on Technology Enhanced Learning)",
    date: "2025",
    credentialId: "NPTEL-NET-37492047",
    skills: ["TCP/IP Stack", "DNS/DHCP Protocols", "Routing Algorithms", "Socket Security"],
    color: "#00f0ff" // cyan
  },
  {
    id: 3,
    title: "Full Stack Development Certification",
    issuer: "Industry Standard Grid Credential",
    date: "2025",
    credentialId: "FSD-CERT-90483829",
    skills: ["React/Next.js", "REST APIs", "Node.js/Express", "MySQL/MongoDB"],
    color: "#39ff14" // green
  }
];

export default function CertificationDatabase({ position }: { position: [number, number, number] }) {
  const [selectedCert, setSelectedCert] = useState<CertificateData | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const crystalGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (crystalGroupRef.current) {
      // Oscillate height of crystals
      crystalGroupRef.current.position.y = Math.sin(t * 1.2) * 0.12;
      
      // Spin the individual meshes
      crystalGroupRef.current.children.forEach((child, idx) => {
        if (child instanceof THREE.Group) {
          child.rotation.y = t * (0.2 + idx * 0.05);
          child.rotation.x = Math.sin(t * 0.5) * 0.2;
        }
      });
    }
  });

  const handleOpenCert = (cert: CertificateData) => {
    setSelectedCert(cert);
    synthAudio.playAccessGranted();
  };

  const handleCloseCert = () => {
    setSelectedCert(null);
    synthAudio.playClick();
  };

  return (
    <group position={position}>
      {/* Platform pedestal */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[2.5, 2.8, 0.2, 32]} />
        <meshStandardMaterial color="#05050f" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* Floating crystals group */}
      <group ref={crystalGroupRef}>
        {CERTIFICATES.map((cert, idx) => {
          const xOffset = (idx - 1) * 3; // spread out
          const isHovered = hoveredIdx === idx;
          const scale = isHovered ? 1.25 : 1.0;

          return (
            <group key={cert.id} position={[xOffset, 0.2, 0]}>
              {/* Inner crystal group to rotate */}
              <group scale={[scale, scale, scale]}>
                {/* 3D Octahedral Crystal Mesh */}
                <mesh
                  onPointerOver={() => { setHoveredIdx(idx); synthAudio.playClick(); }}
                  onPointerOut={() => setHoveredIdx(null)}
                  onClick={() => handleOpenCert(cert)}
                >
                  <octahedronGeometry args={[0.55]} />
                  <meshBasicMaterial
                    color={cert.color}
                    wireframe
                    transparent
                    opacity={isHovered ? 0.9 : 0.4}
                  />
                </mesh>

                {/* Inner solid core core */}
                <mesh scale={[0.4, 0.4, 0.4]}>
                  <octahedronGeometry args={[0.55]} />
                  <meshBasicMaterial
                    color={cert.color}
                    transparent
                    opacity={0.3}
                  />
                </mesh>

                {/* Satellite data ring */}
                <mesh rotation={[Math.PI / 2, 0.3, 0]}>
                  <torusGeometry args={[0.75, 0.015, 6, 32]} />
                  <meshBasicMaterial
                    color={cert.color}
                    transparent
                    opacity={0.2}
                  />
                </mesh>
              </group>

              {/* Floating label above crystal */}
              <Html distanceFactor={6} position={[0, 1.0, 0]} center className="pointer-events-none">
                <div className={`px-2 py-0.5 border text-[7px] font-mono rounded whitespace-nowrap transition-colors duration-300 ${
                  isHovered ? "border-cyber-cyan text-cyber-cyan bg-black/90" : "border-white/10 text-gray-400 bg-black/45"
                }`}
                style={{ borderColor: isHovered ? "#00f0ff" : `${cert.color}30` }}
                >
                  {idx === 0 || idx === 1 ? "NPTEL CORE" : "GRID FULLSTACK"}
                </div>
              </Html>
            </group>
          );
        })}
      </group>

      {/* Holographic certificate expansion viewer */}
      {selectedCert && (
        <Html position={[0, 1.4, 0]} center className="pointer-events-none z-50">
          <div className="w-[350px] p-5 border border-cyber-purple/40 rounded-lg bg-[#030308]/95 text-white font-mono text-xs space-y-4 shadow-[0_0_20px_rgba(189,0,255,0.15)] relative pointer-events-auto">
            {/* Close */}
            <button
              onClick={handleCloseCert}
              className="absolute top-3 right-3 text-gray-400 hover:text-cyber-magenta transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2.5 border-b border-white/10 pb-2">
              <Database className="w-5 h-5 text-cyber-purple animate-pulse" />
              <div>
                <h3 className="font-orbitron font-bold text-cyber-purple uppercase tracking-widest text-xs leading-tight">
                  {selectedCert.title}
                </h3>
                <span className="text-[9px] text-gray-400 font-semibold">{selectedCert.issuer}</span>
              </div>
            </div>

            {/* Date and ID */}
            <div className="grid grid-cols-2 gap-2 text-[10px] bg-white/5 p-2 rounded border border-white/5">
              <div className="flex items-center gap-1.5 text-gray-400">
                <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>Issued: {selectedCert.date}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-cyber-green" />
                <span className="truncate">ID: {selectedCert.credentialId}</span>
              </div>
            </div>

            {/* Verified Skills */}
            <div className="space-y-2">
              <div className="text-[9px] text-cyber-cyan uppercase tracking-wider font-semibold">
                Decrypted Skill Signatures:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skills.map((skill, idx) => (
                  <span key={idx} className="px-2 py-0.5 border border-cyber-cyan/25 rounded bg-cyber-cyan/5 text-[9px] text-cyber-cyan font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Verification Link */}
            <button
              onClick={() => { synthAudio.playClick(); window.open("https://nptel.ac.in", "_blank"); }}
              className="w-full flex items-center justify-center gap-1.5 py-2 mt-2 border border-cyber-purple bg-cyber-purple/10 text-cyber-purple hover:bg-cyber-purple hover:text-black font-orbitron uppercase text-[10px] font-semibold tracking-widest rounded transition-all cursor-pointer"
            >
              Verify Certificate <Award className="w-4 h-4" />
            </button>
          </div>
        </Html>
      )}
    </group>
  );
}
